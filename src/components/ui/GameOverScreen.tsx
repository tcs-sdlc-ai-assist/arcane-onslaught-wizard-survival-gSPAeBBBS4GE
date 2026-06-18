import React, { useEffect, useRef, useState } from 'react';
import { loadHighScore, saveHighScore } from '../../game/persistence';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [highScore] = useState<number>(() => loadHighScore());
  const isNewHighScore = score > highScore;

  /* Save high score once on mount if the player beat the previous record */
  useEffect(() => {
    if (isNewHighScore) {
      saveHighScore(score);
    }
  }, [isNewHighScore, score]);

  /* Listen for 'R' key to restart */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        onRestart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onRestart]);

  /* Auto-focus the restart button for keyboard accessibility */
  useEffect(() => {
    buttonRef.current?.focus();
  }, []);

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Title */}
      <h1 className="text-5xl font-bold text-red-500 drop-shadow-[0_0_12px_#ef4444] tracking-widest mb-4 select-none">
        GAME OVER
      </h1>

      {/* Final Score */}
      <p className="text-2xl text-white font-mono mb-2">
        Score: {score}
      </p>

      {/* High Score / New High Score */}
      {isNewHighScore ? (
        <p className="text-yellow-400 text-xl font-bold animate-pulse mb-8">
          🏆 NEW HIGH SCORE!
        </p>
      ) : (
        <p className="text-gray-400 text-lg font-mono mb-8">
          High Score: {highScore}
        </p>
      )}

      {/* Restart Button */}
      <button
        ref={buttonRef}
        type="button"
        onClick={onRestart}
        className="px-12 py-4 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white text-2xl font-bold rounded-lg shadow-neon-cyan transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:ring-offset-2 focus:ring-offset-black select-none"
        aria-label="Restart game"
      >
        RESTART
      </button>

      {/* Hint */}
      <p className="mt-6 text-gray-500 text-xs animate-pulse">
        Press R to restart
      </p>
    </div>
  );
};
