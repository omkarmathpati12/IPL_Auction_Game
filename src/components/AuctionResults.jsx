import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Printer, Download, ArrowLeft, TrendingUp, Sparkles, Award, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { calculateTeamStrength, formatCurrency, groupPlayersByRole } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';
import { CountryFlag } from './CountryFlag.jsx';

const ROLE_STYLES = {
  Batters: 'text-amber-300 border-amber-400/30',
  Wicketkeepers: 'text-purple-300 border-purple-400/30',
  'All-Rounders': 'text-emerald-300 border-emerald-400/30',
  Bowlers: 'text-sky-300 border-sky-400/30'
};

export function AuctionResults({ state, stats, onBackToRoom, onRequeueUnsold, onOpenTrade, onNewAuction }) {
  const rankedTeams = useMemo(() => {
    return Object.values(state.teams)
      .filter((t) => t.isActive || t.playerIds.length > 0)
      .map((ts) => {
        const players = ts.playerIds.map((id) => PLAYER_MAP[id]).filter(Boolean);
        const strength = calculateTeamStrength(players, state.rules.overseasLimit);
        const grouped = groupPlayersByRole(players);
        return { ...ts, players, grouped, strength, meta: TEAM_MAP[ts.teamId] };
      })
      .sort((a, b) => b.strength.overall - a.strength.overall);
  }, [state.teams, state.rules.overseasLimit]);

  const bestBatting = useMemo(() => [...rankedTeams].sort((a, b) => b.strength.batting - a.strength.batting)[0], [rankedTeams]);
  const bestBowling = useMemo(() => [...rankedTeams].sort((a, b) => b.strength.bowling - a.strength.bowling)[0], [rankedTeams]);
  const champion = rankedTeams[0];

  const downloadReport = () => {
    const report = {
      inviteCode: state.inviteCode,
      generatedAt: new Date().toISOString(),
      stats: {
        soldCount: stats.soldCount,
        unsoldCount: stats.unsoldCount,
        totalSpent: formatCurrency(stats.totalSpentLakhs),
        mostExpensive: stats.mostExpensive
          ? `${stats.mostExpensive.player.name} (${stats.mostExpensive.teamId} - ${formatCurrency(stats.mostExpensive.priceLakhs)})`
          : null,
        biggestBargain: stats.cheapest
          ? `${stats.cheapest.player.name} (${stats.cheapest.teamId} - ${formatCurrency(stats.cheapest.priceLakhs)})`
          : null
      },
      squads: rankedTeams.map((t) => ({
        team: t.meta.name,
        owner: t.ownerName,
        remainingPurse: formatCurrency(t.purseLakhs),
        spent: formatCurrency(t.spentLakhs),
        overallRating: t.strength.overall,
        roles: {
          Batters: t.grouped.Batters.map((p) => `${p.name} (${formatCurrency(state.playerResults[p.id]?.priceLakhs || 0)})`),
          Wicketkeepers: t.grouped.Wicketkeepers.map((p) => `${p.name} (${formatCurrency(state.playerResults[p.id]?.priceLakhs || 0)})`),
          'All-Rounders': t.grouped['All-Rounders'].map((p) => `${p.name} (${formatCurrency(state.playerResults[p.id]?.priceLakhs || 0)})`),
          Bowlers: t.grouped.Bowlers.map((p) => `${p.name} (${formatCurrency(state.playerResults[p.id]?.priceLakhs || 0)})`)
        }
      }))
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `IPL-Auction-2027-Report-${state.inviteCode}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2">
        {!state.auctionEnded && (
          <button
            type="button"
            onClick={onBackToRoom}
            className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Auction Room
          </button>
        )}

        <div className="flex flex-wrap gap-2">
          {state.auctionEnded && (
            <button
              type="button"
              onClick={onOpenTrade}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg hover:bg-emerald-400"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" /> Open Post-Auction Trade Center
            </button>
          )}
          {stats.unsoldCount > 0 && state.isHost && (
            <button
              type="button"
              onClick={onRequeueUnsold}
              className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-sky-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Re-Auction Unsold ({stats.unsoldCount})
            </button>
          )}
          <button
            type="button"
            onClick={downloadReport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-white hover:bg-sky-400"
          >
            <Download className="h-3.5 w-3.5" /> Download JSON
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
          >
            <Printer className="h-3.5 w-3.5" /> Print Report
          </button>
        </div>
      </div>

      {/* Trophy Presentation Hero */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-gold print-card relative mb-6 overflow-hidden rounded-3xl p-6 text-center sm:p-8"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20"
        >
          <Trophy className="h-10 w-10 text-amber-300" />
        </motion.div>
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
          {state.auctionEnded ? 'Auction Concluded • Trade Window Open' : 'Live Standings Preview'}
        </div>
        <h1 className="mt-1 font-display text-4xl font-extrabold uppercase text-white sm:text-6xl">
          Final Squads &amp; Trophy Standings
        </h1>
        {champion && champion.players.length > 0 && (
          <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-amber-400/50 bg-slate-950/60 px-5 py-2.5">
            <TeamLogo teamId={champion.teamId} size={42} showRing />
            <div className="text-left">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">Strongest Rated Squad</div>
              <div className="font-display text-2xl font-extrabold text-white">
                {champion.meta.name} — {champion.strength.overall} OVR
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Awards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel print-card rounded-2xl p-4">
          <TrendingUp className="mb-1.5 h-4 w-4 text-amber-400" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Most Expensive Signing</div>
          <div className="mt-1 font-display text-xl font-bold text-white">
            {stats.mostExpensive ? stats.mostExpensive.player.name : '—'}
          </div>
          <div className="font-mono text-xs text-amber-300">
            {stats.mostExpensive ? `${stats.mostExpensive.teamId} • ${formatCurrency(stats.mostExpensive.priceLakhs)}` : 'No sales yet'}
          </div>
        </div>

        <div className="glass-panel print-card rounded-2xl p-4">
          <Sparkles className="mb-1.5 h-4 w-4 text-emerald-400" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Biggest Bargain</div>
          <div className="mt-1 font-display text-xl font-bold text-white">
            {stats.cheapest ? stats.cheapest.player.name : '—'}
          </div>
          <div className="font-mono text-xs text-emerald-300">
            {stats.cheapest ? `${stats.cheapest.teamId} • ${formatCurrency(stats.cheapest.priceLakhs)}` : 'No sales yet'}
          </div>
        </div>

        <div className="glass-panel print-card rounded-2xl p-4">
          <Award className="mb-1.5 h-4 w-4 text-sky-400" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best Batting Lineup</div>
          <div className="mt-1 font-display text-xl font-bold text-white">
            {bestBatting ? bestBatting.meta.name : '—'}
          </div>
          <div className="font-mono text-xs text-sky-300">
            {bestBatting ? `Rating: ${bestBatting.strength.batting}/100` : '—'}
          </div>
        </div>

        <div className="glass-panel print-card rounded-2xl p-4">
          <Award className="mb-1.5 h-4 w-4 text-rose-400" />
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best Bowling Attack</div>
          <div className="mt-1 font-display text-xl font-bold text-white">
            {bestBowling ? bestBowling.meta.name : '—'}
          </div>
          <div className="font-mono text-xs text-rose-300">
            {bestBowling ? `Rating: ${bestBowling.strength.bowling}/100` : '—'}
          </div>
        </div>
      </div>

      {/* Structured Squad Cards: Batters / Wicketkeepers / All-Rounders / Bowlers */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {rankedTeams.map((t, idx) => (
          <div key={t.teamId} className="glass-panel print-card rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-extrabold text-amber-400">#{idx + 1}</span>
                <TeamLogo teamId={t.teamId} size={42} />
                <div>
                  <div className="font-display text-xl font-extrabold uppercase leading-none text-white">{t.meta.name}</div>
                  <div className="text-[11px] text-slate-400">{t.ownerName} • {t.players.length} Players</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-extrabold text-amber-300">{t.strength.overall}</div>
                <div className="text-[9px] uppercase tracking-widest text-slate-400">OVR Rating</div>
              </div>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2 text-center text-[11px]">
              <div className="rounded-xl bg-slate-950/70 p-2">
                <div className="text-[9px] uppercase text-slate-400">Spent</div>
                <div className="font-mono font-bold text-amber-300">{formatCurrency(t.spentLakhs, true)}</div>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-2">
                <div className="text-[9px] uppercase text-slate-400">Remaining</div>
                <div className="font-mono font-bold text-emerald-300">{formatCurrency(t.purseLakhs, true)}</div>
              </div>
            </div>

            {t.players.length === 0 ? (
              <div className="py-3 text-center text-xs text-slate-500">No players purchased.</div>
            ) : (
              <div className="space-y-2.5">
                {Object.entries(t.grouped).map(([roleLabel, list]) => {
                  if (list.length === 0) return null;
                  return (
                    <div key={roleLabel}>
                      <div className={`mb-1 flex items-center justify-between border-b pb-0.5 text-[10px] font-bold uppercase tracking-wider ${ROLE_STYLES[roleLabel]}`}>
                        <span>{roleLabel}</span>
                        <span>{list.length}</span>
                      </div>
                      <div className="space-y-1">
                        {list.map((p) => (
                          <div key={p.id} className="flex items-center justify-between rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs">
                            <span className="flex min-w-0 items-center gap-1.5 truncate font-medium text-slate-100">
                              <CountryFlag flagCode={p.flag} country={p.country} size="sm" />
                              <span className="truncate">{p.name}</span>
                            </span>
                            <span className="shrink-0 font-mono font-bold text-amber-300">
                              {formatCurrency(state.playerResults[p.id]?.priceLakhs || 0, true)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="no-print mt-8 text-center">
        <button
          type="button"
          onClick={onNewAuction}
          className="rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-8 py-3.5 font-display text-xl font-extrabold uppercase text-slate-950 shadow-xl transition hover:brightness-110"
        >
          Start A Fresh Unique Auction
        </button>
      </div>
    </div>
  );
}
