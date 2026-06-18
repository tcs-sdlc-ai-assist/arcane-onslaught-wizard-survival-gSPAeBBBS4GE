import React from 'react';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { GameScene } from './components/3d/GameScene';
import { OverlayManager } from './components/ui/OverlayManager';
import { useGameEngine } from './game/useGameEngine';

export default function App() {
  const { engineRef, inputRef, hudData, gamePhase, start, reset, syncHUD } =
    useGameEngine();

  return (
    <AccessibilityProvider>
      <div className="relative w-screen h-screen overflow-hidden">
        <GameScene
          engineRef={engineRef}
          inputRef={inputRef}
          syncHUD={syncHUD}
        />
        <OverlayManager
          gamePhase={gamePhase}
          hudData={hudData}
          score={hudData.score}
          onPlay={start}
          onRestart={reset}
        />
      </div>
    </AccessibilityProvider>
  );
}
