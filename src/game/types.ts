export interface Player {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  health: number;
  maxHealth: number;
  fireCooldown: number;
  angle: number;
  invulnUntil: number;
}

export interface Enemy {
  x: number;
  z: number;
  speed: number;
  radius: number;
  hp: number;
  alive: boolean;
}

export interface Projectile {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  alive: boolean;
}

export type GameStateName = 'start' | 'playing' | 'gameover';

export interface GameState {
  score: number;
  highScore: number;
  elapsed: number;
  spawnTimer: number;
  state: GameStateName;
  wave: number;
  playerHealth: number;
  playerMaxHealth: number;
}

export interface InputState {
  keys: Record<string, boolean>;
  mouseDown: boolean;
  mouseX: number;
  mouseY: number;
  aimX: number;
  aimZ: number;
}

export interface AccessibilityOptions {
  prefersReducedMotion: boolean;
  colorBlindMode: boolean;
  sfxMuted: boolean;
}

export interface HUDData {
  score: number;
  highScore: number;
  health: number;
  maxHealth: number;
  timer: number;
  wave: number;
}
