// ---------------------------------------------------------------------------
// Arcane Onslaught – tunable game parameters
// ---------------------------------------------------------------------------

/** Half-extent of the square arena (full size = ARENA_HALF_SIZE * 2). */
export const ARENA_HALF_SIZE = 20;

// ── Player ─────────────────────────────────────────────────────────────────
export const PLAYER_SPEED = 8;
export const PLAYER_RADIUS = 0.5;
export const PLAYER_MAX_HEALTH = 100;

/** Minimum seconds between consecutive shots. */
export const FIRE_COOLDOWN = 0.2;

// ── Bolts (projectiles) ────────────────────────────────────────────────────
export const BOLT_SPEED = 25;
export const BOLT_RADIUS = 0.15;
export const MAX_BOLTS = 100;

// ── Enemies ────────────────────────────────────────────────────────────────
export const ENEMY_BASE_SPEED = 3;
export const ENEMY_RADIUS = 0.4;
export const MAX_ENEMIES = 200;

// ── Waves & spawning ───────────────────────────────────────────────────────
/** Seconds between successive enemy waves. */
export const SPAWN_INTERVAL = 10;

/** Number of enemies in the first wave. */
export const BASE_WAVE_SIZE = 5;

// ── Scoring & combat ───────────────────────────────────────────────────────
export const SCORE_PER_KILL = 10;
export const DAMAGE_PER_HIT = 20;

/** Seconds of invulnerability after the player takes a hit. */
export const INVULN_DURATION = 1.0;

// ── Difficulty ─────────────────────────────────────────────────────────────
/** Seconds between automatic difficulty increases. */
export const DIFFICULTY_SCALE_INTERVAL = 30;

// ── Camera ─────────────────────────────────────────────────────────────────
export const CAMERA_POSITION: [number, number, number] = [0, 30, 20];
export const CAMERA_FOV = 50;

// ── Post-processing ────────────────────────────────────────────────────────
export const BLOOM_INTENSITY = 1.5;
export const DPR_RANGE: [number, number] = [1, 2];

// ── HUD ────────────────────────────────────────────────────────────────────
/** Milliseconds between HUD re-renders (≈ 10 Hz). */
export const HUD_THROTTLE_MS = 100;
