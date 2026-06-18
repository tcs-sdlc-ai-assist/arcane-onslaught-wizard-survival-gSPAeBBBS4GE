import React, { useEffect } from 'react';
import { loadHighScore } from '../../game/persistence';

interface StartScreenProps {
  onPlay: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onPlay }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onPlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onPlay]);

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Title */}
      <h1 className="text-4xl md:text-6xl font-bold text-neon-cyan drop-shadow-[0_0_12px_#00f0ff] tracking-widest mb-2 select-none">
        ARCANE ONSLAUGHT
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-gray-300 mb-8 tracking-wide">
        Wizard Survival Shooter
      </p>

      {/* High Score */}
      <p className="text-yellow-400 text-xl font-semibold mb-8">
        High Score: {loadHighScore()}
      </p>

      {/* Controls Legend */}
      <div className="flex flex-col items-center gap-2 mb-10 text-sm md:text-base text-gray-400">
        <span>
          <kbd className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 font-mono text-xs mr-1">WASD</kbd>
          /
          <kbd className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 font-mono text-xs ml-1 mr-2">Arrow Keys</kbd>
          — Move
        </span>
        <span>
          <kbd className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 font-mono text-xs mr-2">Mouse</kbd>
          — Aim
        </span>
        <span>
          <kbd className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 font-mono text-xs mr-2">Left Click</kbd>
          — Shoot
        </span>
      </div>

      {/* Play Button */}
      <button
        type="button"
        onClick={onPlay}
        className="px-12 py-4 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white text-2xl font-bold rounded-lg shadow-neon-cyan transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:ring-offset-2 focus:ring-offset-black select-none"
        aria-label="Start game"
      >
        PLAY
      </button>

      {/* Hint */}
      <p className="mt-6 text-gray-500 text-xs animate-pulse">
        Press Enter or Space to start
      </p>
    </div>
  );
};
