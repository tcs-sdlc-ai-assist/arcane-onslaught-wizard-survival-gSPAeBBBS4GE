// ---------------------------------------------------------------------------
// Arcane Onslaught – pure math utility functions
// ---------------------------------------------------------------------------

import { ARENA_HALF_SIZE } from './constants';

/** Clamp a value between min and max (inclusive). */
export function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

/** Squared distance between two points on the XZ plane (no sqrt for perf). */
export function distanceSq(
  x1: number,
  z1: number,
  x2: number,
  z2: number,
): number {
  const dx = x2 - x1;
  const dz = z2 - z1;
  return dx * dx + dz * dz;
}

/** Angle (radians) from (fromX, fromZ) toward (toX, toZ) in the XZ plane. */
export function computeAngle(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number,
): number {
  return Math.atan2(toX - fromX, toZ - fromZ);
}

/**
 * Return a random position on one of the four arena edges.
 * The arena spans from -arenaHalfSize to +arenaHalfSize on both X and Z.
 */
export function randomEdgePosition(arenaHalfSize: number): {
  x: number;
  z: number;
} {
  const edge = Math.floor(Math.random() * 4);
  const t = (Math.random() * 2 - 1) * arenaHalfSize; // random value in [-half, +half]

  switch (edge) {
    case 0: // top edge (positive Z)
      return { x: t, z: arenaHalfSize };
    case 1: // bottom edge (negative Z)
      return { x: t, z: -arenaHalfSize };
    case 2: // right edge (positive X)
      return { x: arenaHalfSize, z: t };
    default: // left edge (negative X)
      return { x: -arenaHalfSize, z: t };
  }
}

/** Normalize a 2D vector. Returns {0, 0} when the length is zero. */
export function normalize2D(
  x: number,
  z: number,
): { x: number; z: number } {
  const lenSq = x * x + z * z;
  if (lenSq === 0) {
    return { x: 0, z: 0 };
  }
  const invLen = 1 / Math.sqrt(lenSq);
  return { x: x * invLen, z: z * invLen };
}
