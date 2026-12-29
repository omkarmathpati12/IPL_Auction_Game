import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, X, ShieldCheck } from 'lucide-react';
import { OFFICIAL_IPL_RULES } from '../data/auctionRules.js';

export function IPLRulesModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-amber-400/40"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">Official IPL Auction Rules</h2>
              <p className="text-[11px] text-slate-400">2027 Mega Auction Broadcast Regulations</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-rose-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
          {OFFICIAL_IPL_RULES.map((rule, i) => (
            <div key={rule.title} className="flex items-start gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 font-mono text-xs font-extrabold text-amber-300">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">{rule.title}</h3>
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                    <ShieldCheck className="h-2.5 w-2.5" /> {rule.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{rule.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
