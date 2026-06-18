import { useRef, useState, useEffect, useCallback } from 'react';
import { GameEngine } from './GameEngine';
import { createInputState, setupInputListeners } from './input';
import { playSFX } from './sfxManager';
import type { GameStateName, HUDData, InputState } from './types';
import { HUD_THROTTLE_MS } from './constants';

const INITIAL_HUD: HUDData = {
  score: 0,
  highScore: 0,
  health: 100,
  maxHealth: 100,
  timer: 0,
  wave: 0,
};

export interface UseGameEngineReturn {
  engineRef: React.MutableRefObject<GameEngine>;
  inputRef: React.MutableRefObject<InputState>;
  hudData: HUDData;
  gamePhase: GameStateName;
  start: () => void;
  reset: () => void;
  syncHUD: () => void;
}

export function useGameEngine(): UseGameEngineReturn {
  const engineRef = useRef<GameEngine>(new GameEngine());
  const inputRef = useRef<InputState>(createInputState());
  const [hudData, setHudData] = useState<HUDData>(INITIAL_HUD);
  const [gamePhase, setGamePhase] = useState<GameStateName>('start');
  const lastHudUpdate = useRef<number>(0);

  // ── Setup input listeners & engine state-change callback ────────────────
  useEffect(() => {
    const cleanupInput = setupInputListeners(inputRef.current);

    const engine = engineRef.current;
    engine.onStateChange((state: GameStateName) => {
      setGamePhase(state);
      if (state === 'gameover') {
        playSFX('death');
      }
    });

    return () => {
      cleanupInput();
    };
  }, []);

  // ── Throttled HUD sync (called from GameScene's useFrame, not here) ─────
  const syncHUD = useCallback(() => {
    const now = performance.now();
    if (now - lastHudUpdate.current < HUD_THROTTLE_MS) {
      return;
    }
    lastHudUpdate.current = now;

    const gs = engineRef.current.getGameState();
    setHudData({
      score: gs.score,
      highScore: gs.highScore,
      health: gs.playerHealth,
      maxHealth: gs.playerMaxHealth,
      timer: gs.elapsed,
      wave: gs.wave,
    });
  }, []);

  // ── Start a new game ────────────────────────────────────────────────────
  const start = useCallback(() => {
    engineRef.current.start();
    setGamePhase('playing');
  }, []);

  // ── Reset and immediately start a fresh game ────────────────────────────
  const reset = useCallback(() => {
    engineRef.current.reset();
    engineRef.current.start();
    setGamePhase('playing');
  }, []);

  return {
    engineRef,
    inputRef,
    hudData,
    gamePhase,
    start,
    reset,
    syncHUD,
  };
}
