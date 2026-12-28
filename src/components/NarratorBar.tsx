import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../utils/speech';
import type { SpeechLang } from '../types/cbt';

interface NarratorBarProps {
  id: string;
  label: string;
  activeId: string | null;
  status: NarratorStatus;
  lang: SpeechLang;
  onLangChange?: (lang: SpeechLang) => void;
  showLangSwitch?: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  compact?: boolean;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  id,
  label,
  activeId,
  status,
  lang,
  onLangChange,
  showLangSwitch = false,
  onPlay,
  onPause,
  onStop,
  compact = false,
}) => {
  const isThisActive = activeId === id;
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 ${
        compact ? '' : 'bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5'
      }`}
    >
      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 pr-0.5">
        <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'text-blue-600' : 'text-slate-400'}`} />
        <span className="whitespace-nowrap hidden sm:inline">{label}</span>
        <span className="whitespace-nowrap sm:hidden">Audio</span>
      </span>

      {showLangSwitch && onLangChange && (
        <div className="inline-flex items-center bg-slate-200/70 rounded-lg p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => onLangChange('id-ID')}
            aria-label="Bahasa suara Indonesia"
            className={`px-2 py-0.5 rounded-md transition-colors whitespace-nowrap ${
              lang === 'id-ID' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => onLangChange('en-US')}
            aria-label="English narrator voice"
            className={`px-2 py-0.5 rounded-md transition-colors whitespace-nowrap ${
              lang === 'en-US' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN
          </button>
        </div>
      )}

      {!isPlaying ? (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Putar narator ${label}`}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>{isPaused ? 'Lanjut' : 'Play'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onPause}
          aria-label={`Jeda narator ${label}`}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-amber-500 text-white hover:bg-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 transition-colors whitespace-nowrap"
        >
          <Pause className="w-3 h-3 fill-current" />
          <span>Pause</span>
        </button>
      )}

      <button
        type="button"
        onClick={onStop}
        disabled={!isThisActive}
        aria-label={`Hentikan narator ${label}`}
        className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
          isThisActive
            ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            : 'border-slate-200 bg-slate-100/70 text-slate-400 cursor-not-allowed'
        }`}
      >
        <Square className="w-3 h-3 fill-current" />
        <span>Stop</span>
      </button>
    </div>
  );
};
