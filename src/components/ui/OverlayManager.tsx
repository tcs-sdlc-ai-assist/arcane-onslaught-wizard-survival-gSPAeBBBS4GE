import React from 'react';
import { StartScreen } from './StartScreen';
import { HUD } from './HUD';
import { GameOverScreen } from './GameOverScreen';
import { toggleMute, isMuted } from '../../game/sfxManager';
import type { GameStateName, HUDData } from '../../game/types';

interface OverlayManagerProps {
  gamePhase: GameStateName;
  hudData: HUDData;
  score: number;
  onPlay: () => void;
  onRestart: () => void;
}

export const OverlayManager: React.FC<OverlayManagerProps> = ({
  gamePhase,
  hudData,
  score,
  onPlay,
  onRestart,
}) => {
  const [muted, setMuted] = React.useState<boolean>(isMuted());

  const handleToggleMute = () => {
    toggleMute();
    setMuted(isMuted());
  };

  return (
    <>
      {/* Mute toggle — always visible */}
      <button
        type="button"
        onClick={handleToggleMute}
        className="absolute top-3 right-3 z-20 flex items-center justify-center w-10 h-10 rounded-lg bg-gray-900/70 hover:bg-gray-800 text-white text-xl transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-black select-none"
        aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      >
        {muted ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>

      {/* Phase-based overlay rendering */}
      {gamePhase === 'start' && <StartScreen onPlay={onPlay} />}
      {gamePhase === 'playing' && <HUD data={hudData} />}
      {gamePhase === 'gameover' && (
        <GameOverScreen score={score} onRestart={onRestart} />
      )}
    </>
  );
};
