import React from 'react';
import { motion } from 'framer-motion';
import { History, X, TrendingUp, Flame, Shield } from 'lucide-react';
import { PLAYER_MAP } from '../data/players.js';
import { formatCurrency } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';

export function AuctionReplay({ playerResults, stats, onClose }) {
  const entries = Object.entries(playerResults || {}).reverse();

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-amber-400/35"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">Auction Replay & Live Stats</h2>
              <p className="text-[11px] text-slate-400">Complete sale history, bidding wars, and spending records</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-rose-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Total Spent</div>
              <div className="mt-0.5 font-mono text-lg font-extrabold text-amber-300">{formatCurrency(stats.totalSpentLakhs, true)}</div>
            </div>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Sold / Unsold</div>
              <div className="mt-0.5 font-mono text-lg font-extrabold text-white">
                <span className="text-emerald-400">{stats.soldCount}</span> / <span className="text-rose-400">{stats.unsoldCount}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
                <TrendingUp className="h-3 w-3 text-amber-400" /> Top Buy
              </div>
              <div className="mt-0.5 truncate text-xs font-bold text-white">
                {stats.mostExpensive ? `${stats.mostExpensive.player.name} (${formatCurrency(stats.mostExpensive.priceLakhs, true)})` : '—'}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
                <Flame className="h-3 w-3 text-rose-400" /> Most Active
              </div>
              <div className="mt-0.5 truncate text-xs font-bold text-white">
                {stats.mostActiveBidder ? `${stats.mostActiveBidder.teamId} (${stats.mostActiveBidder.bidsCount} bids)` : '—'}
              </div>
            </div>
          </div>

          {/* Complete history list */}
          <div className="space-y-2">
            {entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-xs text-slate-500">
                No completed lots yet. Drop the hammer to build your auction replay!
              </div>
            ) : (
              entries.map(([pid, res]) => {
                const player = PLAYER_MAP[pid];
                if (!player) return null;
                return (
                  <div key={pid} className="rounded-2xl border border-slate-700/60 bg-slate-900/65 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {res.status === 'sold' ? <TeamLogo teamId={res.teamId} size={30} /> : null}
                        <div>
                          <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                            {player.name}
                            {res.viaRTM && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-bold text-sky-300">
                                <Shield className="h-2.5 w-2.5" /> RTM
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {player.category} • {player.role} • Base {formatCurrency(player.basePrice, true)}
                          </div>
                        </div>
                      </div>
                      {res.status === 'sold' ? (
                        <div className="text-right">
                          <div className="font-mono text-sm font-extrabold text-amber-300">{formatCurrency(res.priceLakhs)}</div>
                          <div className="text-[10px] font-semibold text-emerald-400">SOLD to {res.teamId}</div>
                        </div>
                      ) : (
                        <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-bold text-rose-300">UNSOLD</span>
                      )}
                    </div>
                    {res.bidHistory?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-800/80 pt-2">
                        {res.bidHistory.slice(0, 8).map((b, i) => (
                          <span key={i} className="rounded-md bg-slate-950/80 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                            {b.teamId} {formatCurrency(b.amountLakhs, true)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
