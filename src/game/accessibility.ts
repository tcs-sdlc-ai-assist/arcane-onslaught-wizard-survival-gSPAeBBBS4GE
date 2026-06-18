import type { AccessibilityOptions } from './types';

export function detectReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function createDefaultAccessibilityOptions(): AccessibilityOptions {
  return {
    prefersReducedMotion: detectReducedMotion(),
    colorBlindMode: false,
    sfxMuted: false,
  };
}
