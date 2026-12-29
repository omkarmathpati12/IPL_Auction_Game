import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from './AudioManager.jsx';

export function AudioControls({ muted, volume, onToggleMute, onVolumeChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-1">
      <button
        type="button"
        onClick={() => {
          onToggleMute();
        }}
        title={muted ? 'Unmute Audio' : 'Mute Audio'}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-200 transition hover:border-amber-400/60 hover:text-amber-300"
      >
        {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-amber-400" />}
      </button>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="hidden h-9 items-center rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 text-[11px] font-semibold text-slate-300 transition hover:border-amber-400/50 sm:flex"
      >
        {Math.round(volume * 100)}%
      </button>

      {open && (
        <div className="glass-panel absolute right-0 top-11 z-50 w-44 rounded-xl p-3">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span>Broadcast Volume</span>
            <span className="font-mono text-amber-300">{muted ? 'MUTE' : `${Math.round(volume * 100)}%`}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={muted ? 0 : volume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              onVolumeChange(val);
              audioEngine.setVolume(val);
              if (val > 0 && muted) onToggleMute();
            }}
            className="h-1.5 w-full cursor-pointer accent-amber-400"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2 w-full rounded-md bg-slate-800 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}
