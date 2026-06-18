// ---------------------------------------------------------------------------
// Arcane Onslaught – GameEngine (pure simulation, no React / R3F imports)
// ---------------------------------------------------------------------------

import type { Player, Enemy, Projectile, GameState, GameStateName, InputState } from './types';
import {
  ARENA_HALF_SIZE,
  PLAYER_SPEED,
  PLAYER_RADIUS,
  PLAYER_MAX_HEALTH,
  FIRE_COOLDOWN,
  BOLT_SPEED,
  ENEMY_BASE_SPEED,
  SPAWN_INTERVAL,
  BASE_WAVE_SIZE,
  SCORE_PER_KILL,
  DAMAGE_PER_HIT,
  INVULN_DURATION,
  DIFFICULTY_SCALE_INTERVAL,
} from './constants';
import { clamp, distanceSq, computeAngle, randomEdgePosition } from './utils';
import {
  createEnemyPool,
  createBoltPool,
  acquireEnemy,
  acquireBolt,
  releaseEnemy,
  releaseBolt,
} from './pool';
import { loadHighScore, saveHighScore } from './persistence';

// ---------------------------------------------------------------------------
// Reusable temporaries – hoisted to module scope so update() never allocates.
// ---------------------------------------------------------------------------
let _dx = 0;
let _dz = 0;
let _lenSq = 0;
let _invLen = 0;

export class GameEngine {
  // ── Public entity state ──────────────────────────────────────────────────
  public player: Player;
  public enemies: Enemy[];
  public bolts: Projectile[];
  public gameState: GameState;

  // ── Private ──────────────────────────────────────────────────────────────
  private stateChangeCallbacks: ((state: GameStateName) => void)[] = [];
  private aimX = 0;
  private aimZ = 0;

  // Internal accumulators kept separate from the public gameState so we can
  // sync them at the end of each tick without extra object creation.
  private score = 0;
  private elapsed = 0;
  private spawnTimer = 0;
  private wave = 0;

  constructor() {
    this.player = {
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      radius: PLAYER_RADIUS,
      health: PLAYER_MAX_HEALTH,
      maxHealth: PLAYER_MAX_HEALTH,
      fireCooldown: 0,
      angle: 0,
      invulnUntil: 0,
    };

    this.enemies = createEnemyPool();
    this.bolts = createBoltPool();

    this.gameState = {
      score: 0,
      highScore: loadHighScore(),
      elapsed: 0,
      spawnTimer: 0,
      state: 'start',
      wave: 0,
      playerHealth: PLAYER_MAX_HEALTH,
      playerMaxHealth: PLAYER_MAX_HEALTH,
    };
  }

  // ── Public API ───────────────────────────────────────────────────────────

  /** Main simulation tick – only runs while the game is in the 'playing' state. */
  public update(delta: number, input: InputState): void {
    if (this.gameState.state !== 'playing') {
      return;
    }

    // (a) Advance elapsed time
    this.elapsed += delta;

    // (b) Player movement ────────────────────────────────────────────────
    _dx = 0;
    _dz = 0;

    if (input.keys['w'] || input.keys['W'] || input.keys['ArrowUp']) {
      _dz -= 1;
    }
    if (input.keys['s'] || input.keys['S'] || input.keys['ArrowDown']) {
      _dz += 1;
    }
    if (input.keys['a'] || input.keys['A'] || input.keys['ArrowLeft']) {
      _dx -= 1;
    }
    if (input.keys['d'] || input.keys['D'] || input.keys['ArrowRight']) {
      _dx += 1;
    }

    // Normalize diagonal movement (inline to avoid allocation)
    _lenSq = _dx * _dx + _dz * _dz;
    if (_lenSq > 0) {
      _invLen = 1 / Math.sqrt(_lenSq);
      _dx *= _invLen;
      _dz *= _invLen;
    }

    this.player.vx = _dx * PLAYER_SPEED;
    this.player.vz = _dz * PLAYER_SPEED;
    this.player.x += this.player.vx * delta;
    this.player.z += this.player.vz * delta;

    // Clamp to arena bounds (accounting for player radius)
    const bound = ARENA_HALF_SIZE - this.player.radius;
    this.player.x = clamp(this.player.x, -bound, bound);
    this.player.z = clamp(this.player.z, -bound, bound);

    // (c) Player rotation toward aim point
    this.player.angle = computeAngle(this.player.x, this.player.z, this.aimX, this.aimZ);

    // (d) Fire cooldown & shooting ──────────────────────────────────────
    this.player.fireCooldown -= delta;

    if (input.mouseDown && this.player.fireCooldown <= 0) {
      const bolt = acquireBolt(this.bolts);
      if (bolt !== null) {
        bolt.x = this.player.x;
        bolt.z = this.player.z;

        // Direction toward aim point (inline normalize)
        _dx = this.aimX - this.player.x;
        _dz = this.aimZ - this.player.z;
        _lenSq = _dx * _dx + _dz * _dz;
        if (_lenSq > 0) {
          _invLen = 1 / Math.sqrt(_lenSq);
          _dx *= _invLen;
          _dz *= _invLen;
        }

        bolt.vx = _dx * BOLT_SPEED;
        bolt.vz = _dz * BOLT_SPEED;
        bolt.alive = true;

        this.player.fireCooldown = FIRE_COOLDOWN;
      }
    }

    // (e) Update bolts ──────────────────────────────────────────────────
    for (let i = 0; i < this.bolts.length; i++) {
      const b = this.bolts[i];
      if (!b.alive) continue;

      b.x += b.vx * delta;
      b.z += b.vz * delta;

      // Release if out of arena bounds (with a small margin)
      if (
        b.x < -ARENA_HALF_SIZE - 1 ||
        b.x > ARENA_HALF_SIZE + 1 ||
        b.z < -ARENA_HALF_SIZE - 1 ||
        b.z > ARENA_HALF_SIZE + 1
      ) {
        releaseBolt(b);
      }
    }

    // (f) Spawn timer & wave spawning ───────────────────────────────────
    this.spawnTimer += delta;

    if (this.spawnTimer >= SPAWN_INTERVAL) {
      const waveSize =
        BASE_WAVE_SIZE +
        Math.floor(this.elapsed / DIFFICULTY_SCALE_INTERVAL) * 2;

      for (let i = 0; i < waveSize; i++) {
        const enemy = acquireEnemy(this.enemies);
        if (enemy === null) break; // pool full

        const pos = randomEdgePosition(ARENA_HALF_SIZE);
        enemy.x = pos.x;
        enemy.z = pos.z;
        enemy.speed = ENEMY_BASE_SPEED * (1 + this.elapsed / 120);
        enemy.alive = true;
        enemy.hp = 1;
      }

      this.spawnTimer = 0;
      this.wave++;
    }

    // (g) Enemy AI – move toward player ─────────────────────────────────
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (!e.alive) continue;

      _dx = this.player.x - e.x;
      _dz = this.player.z - e.z;
      _lenSq = _dx * _dx + _dz * _dz;

      if (_lenSq > 0) {
        _invLen = 1 / Math.sqrt(_lenSq);
        e.x += _dx * _invLen * e.speed * delta;
        e.z += _dz * _invLen * e.speed * delta;
      }
    }

    // (h) Collision: bolt ↔ enemy ───────────────────────────────────────
    for (let bi = 0; bi < this.bolts.length; bi++) {
      const b = this.bolts[bi];
      if (!b.alive) continue;

      for (let ei = 0; ei < this.enemies.length; ei++) {
        const e = this.enemies[ei];
        if (!e.alive) continue;

        const combinedR = b.radius + e.radius;
        if (distanceSq(b.x, b.z, e.x, e.z) < combinedR * combinedR) {
          releaseBolt(b);
          releaseEnemy(e);
          this.score += SCORE_PER_KILL;
          break; // bolt is consumed – move to next bolt
        }
      }
    }

    // (i) Collision: enemy ↔ player ─────────────────────────────────────
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (!e.alive) continue;

      const combinedR = e.radius + this.player.radius;
      if (
        distanceSq(e.x, e.z, this.player.x, this.player.z) <
        combinedR * combinedR
      ) {
        if (this.elapsed > this.player.invulnUntil) {
          this.player.health -= DAMAGE_PER_HIT;
          this.player.invulnUntil = this.elapsed + INVULN_DURATION;
        }
        releaseEnemy(e);
      }
    }

    // (j) Health check ──────────────────────────────────────────────────
    if (this.player.health <= 0) {
      this.player.health = 0;
      if (this.score > this.gameState.highScore) {
        this.gameState.highScore = this.score;
        saveHighScore(this.score);
      }
      this.transitionState('gameover');
    }

    // (k) Sync public gameState ─────────────────────────────────────────
    this.gameState.score = this.score;
    this.gameState.elapsed = this.elapsed;
    this.gameState.spawnTimer = this.spawnTimer;
    this.gameState.wave = this.wave;
    this.gameState.playerHealth = this.player.health;
  }

  /** Return current entity references (no copies – consumers read in place). */
  public getEntities(): { player: Player; enemies: Enemy[]; bolts: Projectile[] } {
    return { player: this.player, enemies: this.enemies, bolts: this.bolts };
  }

  /** Return the current game state snapshot. */
  public getGameState(): GameState {
    return this.gameState;
  }

  /** Full reset – reinitialise all state as if the engine was just constructed. */
  public reset(): void {
    this.player.x = 0;
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vz = 0;
    this.player.health = PLAYER_MAX_HEALTH;
    this.player.maxHealth = PLAYER_MAX_HEALTH;
    this.player.fireCooldown = 0;
    this.player.angle = 0;
    this.player.invulnUntil = 0;

    // Release all pooled entities
    for (let i = 0; i < this.enemies.length; i++) {
      this.enemies[i].alive = false;
    }
    for (let i = 0; i < this.bolts.length; i++) {
      this.bolts[i].alive = false;
    }

    this.score = 0;
    this.elapsed = 0;
    this.spawnTimer = 0;
    this.wave = 0;
    this.aimX = 0;
    this.aimZ = 0;

    this.gameState.score = 0;
    this.gameState.highScore = loadHighScore();
    this.gameState.elapsed = 0;
    this.gameState.spawnTimer = 0;
    this.gameState.state = 'start';
    this.gameState.wave = 0;
    this.gameState.playerHealth = PLAYER_MAX_HEALTH;
    this.gameState.playerMaxHealth = PLAYER_MAX_HEALTH;
  }

  /** Transition to 'playing' and reset gameplay counters. */
  public start(): void {
    this.reset();
    this.transitionState('playing');
  }

  /** Register a callback that fires whenever the game state name changes. */
  public onStateChange(cb: (state: GameStateName) => void): void {
    this.stateChangeCallbacks.push(cb);
  }

  /** Set the world-space aim point (typically from a ground-plane raycast). */
  public setAimPoint(x: number, z: number): void {
    this.aimX = x;
    this.aimZ = z;
  }

  // ── Private ──────────────────────────────────────────────────────────────

  private transitionState(newState: GameStateName): void {
    this.gameState.state = newState;
    for (let i = 0; i < this.stateChangeCallbacks.length; i++) {
      this.stateChangeCallbacks[i](newState);
    }
  }
}
