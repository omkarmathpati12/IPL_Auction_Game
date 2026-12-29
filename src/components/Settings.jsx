import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings2, X, RotateCcw, Save } from 'lucide-react';

export function Settings({ rules, onUpdateRules, onResetAll, onClose }) {
  const [purseCr, setPurseCr] = useState(Math.round(rules.initialPurseLakhs / 100));
  const [countdown, setCountdown] = useState(rules.countdownSeconds);
  const [minSquad, setMinSquad] = useState(rules.minSquadSize);
  const [maxSquad, setMaxSquad] = useState(rules.maxSquadSize);
  const [osLimit, setOsLimit] = useState(rules.overseasLimit);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateRules({
      initialPurseLakhs: Math.max(2000, Math.min(30000, Number(purseCr) * 100)),
      countdownSeconds: Math.max(5, Math.min(30, Number(countdown))),
      minSquadSize: Math.max(4, Math.min(20, Number(minSquad))),
      maxSquadSize: Math.max(Number(minSquad), Math.min(25, Number(maxSquad))),
      overseasLimit: Math.max(1, Math.min(12, Number(osLimit)))
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-amber-400/35"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-amber-400" />
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">Host Configuration</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-rose-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 space-y-4 overflow-y-auto p-5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Starting Purse (₹ Cr)</span>
              <input
                type="number"
                value={purseCr}
                onChange={(e) => setPurseCr(e.target.value)}
                min="20"
                max="300"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-white outline-none focus:border-amber-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Countdown (Seconds)</span>
              <input
                type="number"
                value={countdown}
                onChange={(e) => setCountdown(e.target.value)}
                min="5"
                max="30"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-white outline-none focus:border-amber-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Min Squad Size</span>
              <input
                type="number"
                value={minSquad}
                onChange={(e) => setMinSquad(e.target.value)}
                min="4"
                max="20"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-white outline-none focus:border-amber-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Max Squad Size</span>
              <input
                type="number"
                value={maxSquad}
                onChange={(e) => setMaxSquad(e.target.value)}
                min="8"
                max="25"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-white outline-none focus:border-amber-400"
              />
            </label>
            <label className="col-span-2 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Overseas Limit</span>
              <input
                type="number"
                value={osLimit}
                onChange={(e) => setOsLimit(e.target.value)}
                min="1"
                max="12"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-white outline-none focus:border-amber-400"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
            <p className="text-[10px] text-slate-400">
              Duplicate teams are permanently disabled. Trade Center automatically unlocks after the auction ends.
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-1 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 font-display text-lg font-extrabold uppercase text-slate-950 hover:bg-amber-400"
            >
              <Save className="h-4 w-4" /> Save Config
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Clear ALL saved auction progress from localStorage?')) {
                  onResetAll();
                  onClose();
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs font-bold uppercase text-rose-300 hover:bg-rose-500/25"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Game
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
