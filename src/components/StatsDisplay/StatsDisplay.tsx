import React from 'react';
import { StatsDisplayProps } from '../../types';

function formatReadingTime(minutes: number): string {
  const totalSeconds = Math.round(minutes * 60);
  const mm = Math.floor(totalSeconds / 60);
  const ss = totalSeconds % 60;
  return `${mm}:${ss.toString().padStart(2, '0')}`;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats, showReadingTime = true }) => {
  const { characterCount, wordCount, readingTime } = stats;

  return (
    <div className="flex flex-wrap gap-5 sm:gap-6 justify-between mt-3 p-4 bg-slate-800/60 rounded-lg">
      <div className="flex-1 min-w-0 text-center">
        <div className="text-slate-400 text-sm">Characters</div>
        <div className="text-xl font-medium text-slate-100 mt-1">{characterCount}</div>
      </div>

      <div className="flex-1 min-w-0 text-center">
        <div className="text-slate-400 text-sm">Words</div>
        <div className="text-xl font-medium text-slate-100 mt-1">{wordCount}</div>
      </div>

      {showReadingTime && (
        <div className="flex-1 min-w-0 text-center" aria-live="polite">
          <div className="text-slate-400 text-sm">Reading Time</div>
          <div className="text-xl font-medium text-slate-100 mt-1">{formatReadingTime(readingTime)}</div>
        </div>
      )}
    </div>
  );
};

export default StatsDisplay;
