import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CheckCircle2, XCircle } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { formatCurrency } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';

export function RTMSystem({ rtmPrompt, teamsState, onResolve }) {
  if (!rtmPrompt) return null;

  const player = PLAYER_MAP[rtmPrompt.playerId];
  const rtmTeam = TEAM_MAP[rtmPrompt.rtmTeamId];
  const winnerTeam = TEAM_MAP[rtmPrompt.winnerTeamId];
  const rtmState = teamsState[rtmPrompt.rtmTeamId];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[88] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.8, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          className="glass-gold w-full max-w-lg rounded-3xl p-6 text-center sm:p-7"
        >
          <div className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/50 bg-sky-500/20">
            <Shield className="h-8 w-8 text-sky-300" />
          </div>

          <div className="text-xs font-bold uppercase tracking-[0.28em] text-sky-300">Right To Match (RTM) Opportunity</div>
          <h3 className="mt-1 font-display text-4xl font-extrabold uppercase text-white">{player?.name}</h3>

          <div className="my-5 flex items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <TeamLogo teamId={winnerTeam.id} size={52} />
              <span className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">Winning Bid</span>
              <span className="font-mono text-sm font-bold text-amber-300">{formatCurrency(rtmPrompt.amountLakhs)}</span>
            </div>

            <div className="font-display text-xl font-extrabold text-amber-400">VS</div>

            <div className="flex flex-col items-center">
              <TeamLogo teamId={rtmTeam.id} size={52} showRing />
              <span className="mt-1 text-[10px] uppercase tracking-wider text-sky-300">Previous Team</span>
              <span className="font-mono text-xs font-bold text-white">{rtmState?.rtmRemaining || 0} RTM Left</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-white">{rtmTeam.name}</strong> has the Right To Match{' '}
            <strong className="text-amber-300">{winnerTeam.shortName}</strong>'s winning bid of{' '}
            <strong className="text-amber-300">{formatCurrency(rtmPrompt.amountLakhs)}</strong>. Remaining purse after match:{' '}
            <strong className="text-emerald-300">{formatCurrency((rtmState?.purseLakhs || 0) - rtmPrompt.amountLakhs)}</strong>.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onResolve(true)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3.5 font-display text-lg font-extrabold uppercase tracking-wide text-slate-950 shadow-lg transition hover:brightness-110"
            >
              <CheckCircle2 className="h-5 w-5" /> Use RTM & Match
            </button>
            <button
              type="button"
              onClick={() => onResolve(false)}
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-600 bg-slate-900/80 px-5 py-3.5 font-display text-lg font-extrabold uppercase tracking-wide text-slate-200 transition hover:border-rose-400/60 hover:text-rose-300"
            >
              <XCircle className="h-5 w-5" /> Decline RTM
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
