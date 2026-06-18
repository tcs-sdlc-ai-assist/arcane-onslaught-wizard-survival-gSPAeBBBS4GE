import React from 'react';
import type { HUDData } from '../../game/types';

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getHealthColor(ratio: number): string {
  if (ratio > 0.6) return 'bg-green-500';
  if (ratio > 0.3) return 'bg-yellow-400';
  return 'bg-red-500';
}

function getHealthTextColor(ratio: number): string {
  if (ratio > 0.6) return 'text-green-400';
  if (ratio > 0.3) return 'text-yellow-400';
  return 'text-red-400';
}

export const HUD: React.FC<{ data: HUDData }> = ({ data }) => {
  const healthRatio = data.maxHealth > 0 ? data.health / data.maxHealth : 0;
  const healthPercent = Math.max(0, Math.min(100, healthRatio * 100));
  const barColor = getHealthColor(healthRatio);
  const textColor = getHealthTextColor(healthRatio);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none p-4 flex flex-col justify-between">
      {/* Top row */}
      <div className="flex items-start justify-between">
        {/* Top-left: Score */}
        <div className="text-white text-lg font-mono drop-shadow-lg">
          Score: {data.score}
        </div>

        {/* Top-center: Wave + Timer */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-cyan-400 text-lg font-mono drop-shadow-lg">
            Wave {data.wave}
          </span>
          <span className="text-cyan-400 text-base font-mono tabular-nums drop-shadow-lg">
            {formatTimer(data.timer)}
          </span>
        </div>

        {/* Top-right: High Score */}
        <div className="text-yellow-400 text-lg font-mono drop-shadow-lg">
          High Score: {data.highScore}
        </div>
      </div>

      {/* Bottom-center: Health bar */}
      <div className="flex flex-col items-center gap-1 pb-4">
        <div
          className="w-64 h-4 bg-gray-800 rounded-full border border-gray-600 overflow-hidden relative"
          role="progressbar"
          aria-label="Health"
          aria-valuenow={data.health}
          aria-valuemin={0}
          aria-valuemax={data.maxHealth}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${healthPercent}%` }}
          />
          <span
            className={`absolute inset-0 flex items-center justify-center text-xs font-mono font-bold drop-shadow-md ${textColor}`}
          >
            {data.health}/{data.maxHealth}
          </span>
        </div>
      </div>
    </div>
  );
};
