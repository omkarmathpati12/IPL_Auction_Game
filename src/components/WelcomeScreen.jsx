import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gavel, Play, Users, Share2, ShieldCheck, Trophy, Zap, ArrowRight, BookOpen, Bot } from 'lucide-react';
import { TEAMS } from '../data/teams.js';
import { TeamLogo } from './TeamLogo.jsx';

export function WelcomeScreen({ savedExists, inviteCode, onStartNew, onStartSolo, onResume, onJoinCode, onOpenRules, onOpenShare }) {
  const [showJoin, setShowJoin] = useState(false);
  const [codeInput, setCodeInput] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('join') || '';
    }
    return '';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const invitedCode = url.searchParams.get('join')?.trim();
    if (!invitedCode) return;

    url.searchParams.delete('join');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    onJoinCode(invitedCode);
  }, [onJoinCode]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (onJoinCode(codeInput)) {
      setShowJoin(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-3 py-6 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-400/10 sm:h-[780px] sm:w-[780px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/10 sm:h-[560px] sm:w-[560px]" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.26em] text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.2)]"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
          250 Real Auction Stars • ₹120 Cr Mega Purse • Unique Lineup
        </motion.div>

        <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-8xl">
          IPL MEGA <span className="text-gold-shimmer block sm:inline">AUCTION 2027</span>
        </h1>

        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
          Choose your unique IPL franchise, compete in strict 10-second live bidding wars with real player portraits,
          war-room chat &amp; mic talk, and trade players once the auction concludes.
        </p>

        {/* Single Clear Primary CTA + Single Player vs AI + Resume/Join */}
        <div className="mt-8 flex w-full max-w-2xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onStartNew}
            className="animate-border-glow flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-7 py-3.5 font-display text-xl font-extrabold uppercase tracking-wider text-slate-950 shadow-xl transition sm:w-auto"
          >
            <Gavel className="h-5 w-5" />
            Start New Auction
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onStartSolo}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/60 bg-sky-500/20 px-6 py-3.5 font-display text-xl font-extrabold uppercase tracking-wider text-sky-200 shadow-lg transition hover:bg-sky-500/30 sm:w-auto"
          >
            <Bot className="h-5 w-5 text-sky-300" />
            Single Player vs AI
          </motion.button>

          {savedExists && (
            <button
              type="button"
              onClick={onResume}
              className="glass-gold flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold text-amber-200 transition hover:brightness-110 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" />
              Resume Saved
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowJoin((v) => !v)}
            className="glass-panel flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-amber-400/50 sm:w-auto"
          >
            <Users className="h-4 w-4 text-amber-400" />
            Join with Code
          </button>
        </div>

        {showJoin && (
          <motion.form
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleJoin}
            className="glass-panel mt-4 flex w-full max-w-md flex-col gap-2.5 rounded-2xl p-4 sm:flex-row"
          >
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              placeholder="Enter Code (e.g. IPL27-X9K2P)"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 font-mono text-sm uppercase tracking-wider text-white placeholder-slate-500 outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-400"
            >
              Join <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 font-medium text-emerald-300 transition hover:border-emerald-400/50"
          >
            <Share2 className="h-3.5 w-3.5" /> Invite on WhatsApp ({inviteCode})
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 font-medium text-amber-300 transition hover:border-amber-400/50"
          >
            <BookOpen className="h-3.5 w-3.5" /> Official IPL Rules
          </button>
        </div>

        <div className="glass-panel mt-10 w-full rounded-3xl p-4 sm:p-5">
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
            All 10 Official IPL Franchises
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {TEAMS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i + 0.2 }}
                whileHover={{ y: -4, scale: 1.08 }}
                className="flex flex-col items-center gap-1"
              >
                <TeamLogo teamId={t.id} size={42} />
                <span className="font-mono text-[10px] font-bold text-slate-300">{t.shortName}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Zap, title: 'Strict 10s Clock', desc: 'Resets on every valid bid. No pause button — pure arena pressure.' },
            { icon: ShieldCheck, title: 'Post-Auction Trades', desc: 'Unlock the Trade Center once the auction finishes to swap players & cash.' },
            { icon: Trophy, title: 'Real Photos & Flags', desc: 'Live Wikipedia portraits, real country flags, team chat & voice talk.' }
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-panel rounded-2xl p-4 text-left">
              <Icon className="mb-2 h-5 w-5 text-amber-400" />
              <div className="font-display text-lg font-bold uppercase tracking-wide text-white">{title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
