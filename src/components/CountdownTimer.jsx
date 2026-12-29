import React from 'react';
import { motion } from 'framer-motion';

// Compact strict 10-second broadcast auction clock (no pause/resume button).
export function CountdownTimer({ seconds, totalSeconds = 10, running, hasBid }) {
  const pct = Math.max(0, Math.min(100, (seconds / Math.max(1, totalSeconds)) * 100));
  const urgent = seconds <= 3 && running;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const strokeColor = urgent ? '#f43f5e' : seconds <= 5 ? '#f59e0b' : '#38bdf8';

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-slate-700/60 bg-slate-950/75 p-1 sm:p-1.5 ${
        urgent ? 'border-rose-500/70 shadow-[0_0_20px_rgba(244,63,94,0.45)]' : ''
      }`}
    >
      <div className={`relative flex h-12 w-12 items-center justify-center sm:h-16 sm:w-16 ${urgent ? 'animate-urgent' : ''}`}>
        <svg className="h-full w-full -rotate-90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r={radius} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="6" />
          <circle
            cx="45"
            cy="45"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>

        <motion.div
          key={seconds}
          initial={{ scale: urgent ? 1.3 : 1.12, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.18 }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <span
            className={`font-display text-xl font-extrabold leading-none tabular-nums sm:text-3xl ${
              urgent ? 'text-rose-400' : seconds <= 5 ? 'text-amber-300' : 'text-sky-300'
            }`}
          >
            {seconds}
          </span>
        </motion.div>
      </div>

      <span className="mt-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
        {hasBid && running && seconds <= 3
          ? seconds === 3
            ? 'Going 1x'
            : seconds === 2
              ? 'Going 2x'
              : 'Final!'
          : hasBid
            ? 'Reset 10s'
            : 'Clock'}
      </span>
    </div>
  );
}
