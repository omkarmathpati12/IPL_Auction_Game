import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Gavel, Star } from 'lucide-react';
import { PLAYERS, PLAYER_CATEGORIES } from '../data/players.js';
import { TEAM_MAP } from '../data/teams.js';
import { formatCurrency } from '../data/auctionRules.js';
import { PlayerAvatar } from './PlayerAvatar.jsx';
import { CountryFlag } from './CountryFlag.jsx';

export function PlayerDatabaseModal({ playerResults, currentPlayerId, isHost, onBringToBlock, onClose }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [visibleCount, setVisibleCount] = useState(45);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLAYERS.filter((p) => {
      if (category === 'Overseas Players' && !p.isOverseas) return false;
      if (category !== 'All' && category !== 'Overseas Players' && p.category !== category) return false;
      const res = playerResults[p.id];
      if (statusFilter === 'remaining' && res) return false;
      if (statusFilter === 'sold' && res?.status !== 'sold') return false;
      if (statusFilter === 'unsold' && res?.status !== 'unsold') return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.country.toLowerCase().includes(q) && !p.role.toLowerCase().includes(q) && !(p.previousTeam || '').toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b[sortBy] || 0) - (a[sortBy] || 0);
    });
  }, [query, category, statusFilter, sortBy, playerResults]);

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-sky-400/35"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              Player Auction Pool ({filtered.length}/{PLAYERS.length})
            </h2>
            <p className="text-[11px] text-slate-400">
              Search, filter, and inspect real stats &amp; flags{isHost ? ' • Host can summon any upcoming player' : ''}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-rose-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 border-b border-slate-800 bg-slate-950/50 p-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, country, role, or prev team..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-400"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none"
            >
              <option value="all">All Status</option>
              <option value="remaining">Upcoming Only</option>
              <option value="sold">Sold Only</option>
              <option value="unsold">Unsold Only</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none"
            >
              <option value="rating">Sort: Rating</option>
              <option value="basePrice">Sort: Base Price</option>
              <option value="runs">Sort: Runs</option>
              <option value="wickets">Sort: Wickets</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {PLAYER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                  category === cat
                    ? 'bg-amber-400 text-slate-950'
                    : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto p-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, visibleCount).map((p) => {
            const res = playerResults[p.id];
            const isCurrent = p.id === currentPlayerId;
            return (
              <div
                key={p.id}
                className={`flex items-center gap-3 rounded-2xl border p-3 ${
                  isCurrent ? 'border-amber-400 bg-amber-500/10' : 'border-slate-700/70 bg-slate-900/70'
                }`}
              >
                <PlayerAvatar player={p} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-xs font-bold text-white">{p.name}</span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold text-amber-300">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" /> {p.rating}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-400">
                    <CountryFlag flagCode={p.flag} country={p.country} size="sm" />
                    <span className="truncate">{p.role} • {p.country}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-300">Base {formatCurrency(p.basePrice, true)}</span>
                    {res?.status === 'sold' ? (
                      <span
                        className="rounded-full px-2 py-0.5 text-[9px] font-bold text-emerald-300"
                        style={{ backgroundColor: `${TEAM_MAP[res.teamId]?.color || '#10b981'}33` }}
                      >
                        {res.teamId} {formatCurrency(res.priceLakhs, true)}
                      </span>
                    ) : res?.status === 'unsold' ? (
                      <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[9px] font-bold text-rose-300">UNSOLD</span>
                    ) : isCurrent ? (
                      <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-extrabold text-slate-950">ON BLOCK</span>
                    ) : isHost ? (
                      <button
                        type="button"
                        onClick={() => {
                          onBringToBlock(p.id);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[9px] font-bold text-sky-300 hover:bg-sky-500/35"
                      >
                        <Gavel className="h-2.5 w-2.5" /> Summon
                      </button>
                    ) : (
                      <span className="text-[9px] text-slate-500">Upcoming</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length > visibleCount && (
            <div className="col-span-full flex justify-center py-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 45)}
                className="rounded-xl border border-amber-400/40 bg-amber-500/15 px-5 py-2 text-xs font-bold uppercase text-amber-300 hover:bg-amber-500/25"
              >
                Show More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
