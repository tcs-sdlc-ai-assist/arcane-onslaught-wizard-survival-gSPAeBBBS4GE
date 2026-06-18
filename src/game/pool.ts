import type { Enemy, Projectile } from './types';
import { MAX_ENEMIES, MAX_BOLTS, ENEMY_RADIUS, BOLT_RADIUS } from './constants';

// ---------------------------------------------------------------------------
// Entity pools – pre-allocated, fixed-size arrays with zero per-frame allocs.
// Dead entities (alive === false) are recycled via acquire / release helpers.
// ---------------------------------------------------------------------------

/** Pre-allocate a fixed pool of enemies, all initially dead. */
export function createEnemyPool(): Enemy[] {
  const pool: Enemy[] = new Array<Enemy>(MAX_ENEMIES);
  for (let i = 0; i < MAX_ENEMIES; i++) {
    pool[i] = { x: 0, z: 0, speed: 0, radius: ENEMY_RADIUS, hp: 1, alive: false };
  }
  return pool;
}

/** Pre-allocate a fixed pool of projectiles, all initially dead. */
export function createBoltPool(): Projectile[] {
  const pool: Projectile[] = new Array<Projectile>(MAX_BOLTS);
  for (let i = 0; i < MAX_BOLTS; i++) {
    pool[i] = { x: 0, z: 0, vx: 0, vz: 0, radius: BOLT_RADIUS, alive: false };
  }
  return pool;
}

/** Return the first dead enemy in the pool, or null if the pool is full. */
export function acquireEnemy(pool: Enemy[]): Enemy | null {
  for (let i = 0; i < pool.length; i++) {
    if (!pool[i].alive) {
      return pool[i];
    }
  }
  return null;
}

/** Return the first dead bolt in the pool, or null if the pool is full. */
export function acquireBolt(pool: Projectile[]): Projectile | null {
  for (let i = 0; i < pool.length; i++) {
    if (!pool[i].alive) {
      return pool[i];
    }
  }
  return null;
}

/** Mark an enemy as dead so it can be reused by the pool. */
export function releaseEnemy(enemy: Enemy): void {
  enemy.alive = false;
}

/** Mark a bolt as dead so it can be reused by the pool. */
export function releaseBolt(bolt: Projectile): void {
  bolt.alive = false;
}
