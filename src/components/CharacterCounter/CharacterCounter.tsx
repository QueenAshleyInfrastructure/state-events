import React, { useCallback, useState } from 'react';
import TextInput from '../TextInput/TextInput';
import StatsDisplay from '../StatsDisplay/StatsDisplay';
import { CharacterCounterProps, TextStats } from '../../types';

function calculateStats(value: string): TextStats {
  const characterCount = value.length;
  const trimmed = value.trim();
  const wordCount = trimmed === '' ? 0 : trimmed.split(/\s+/).filter(Boolean).length;
  // Average reading speed: 200 words per minute
  const readingTime = wordCount / 200;
  return { characterCount, wordCount, readingTime };
}

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
  minWords = 0,
  maxWords = 0,
  targetReadingTime = 0,
}) => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState<TextStats>(calculateStats(''));
  const [showReadingTime, setShowReadingTime] = useState(true);

  const handleTextChange = useCallback((value: string) => {
    setText(value);
    setStats(calculateStats(value));
  }, []);

  const progressPercent = (() => {
    if (!maxWords || !stats.wordCount) return 0;
    return Math.min(100, Math.round((stats.wordCount / maxWords) * 100));
  })();

  const wordInRange = maxWords
    ? stats.wordCount >= (minWords || 0) && stats.wordCount <= maxWords
    : true;

  return (
    <div>
      <TextInput onTextChange={handleTextChange} value={text} />

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <StatsDisplay stats={stats} showReadingTime={showReadingTime} />

        <label className="flex items-center gap-2 text-slate-400 text-sm cursor-pointer sm:ml-4 sm:shrink-0">
          <input
            type="checkbox"
            checked={showReadingTime}
            onChange={(e) => setShowReadingTime(e.target.checked)}
            className="rounded border-slate-600 text-blue-500 focus:ring-blue-500"
          />
          Show reading time
        </label>
      </div>

      {(minWords || maxWords) && (
        <div className="mt-3 text-slate-400 text-sm">
          <div>Min: {minWords} | Max: {maxWords}</div>
          {maxWords > 0 && (
            <div className="mt-1.5 max-w-xs">
              <div className="h-2 bg-slate-700 rounded overflow-hidden">
                <div
                  className={`h-full rounded transition-all ${
                    progressPercent >= 100 ? 'bg-green-600' : wordInRange ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(100, progressPercent)}%` }}
                />
              </div>
              <div className="text-xs mt-1.5">{progressPercent}%</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CharacterCounter;
