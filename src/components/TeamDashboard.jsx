import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, AlertTriangle, Users, Globe, Shield, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { calculateTeamStrength, formatCurrency, formatShortLakhs, groupPlayersByRole } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';
import { CountryFlag } from './CountryFlag.jsx';

const ROLE_COLORS = {
  Batters: 'text-amber-300 border-amber-400/30',
  Wicketkeepers: 'text-purple-300 border-purple-400/30',
  'All-Rounders': 'text-emerald-300 border-emerald-400/30',
  Bowlers: 'text-sky-300 border-sky-400/30'
};

export function TeamDashboard({ participants, teamsState, playerResults = {}, rules, myTeamId, compact = false }) {
  const [expandedTeamId, setExpandedTeamId] = useState(myTeamId || null);

  const displayTeams = participants.map((p) => teamsState[p.teamId]).filter(Boolean);

  return (
    <div className="space-y-2.5">
      {displayTeams.map((ts) => {
        const team = TEAM_MAP[ts.teamId];
        if (!team) return null;
        const squadPlayers = ts.playerIds.map((pid) => PLAYER_MAP[pid]).filter(Boolean);
        const grouped = groupPlayersByRole(squadPlayers);
        const osCount = squadPlayers.filter((p) => p.isOverseas).length;
        const slotsLeft = Math.max(0, rules.maxSquadSize - squadPlayers.length);
        const pursePct = Math.max(0, Math.min(100, (ts.purseLakhs / Math.max(1, rules.initialPurseLakhs)) * 100));
        const lowPurse = ts.purseLakhs < 2000;
        const strength = calculateTeamStrength(squadPlayers, rules.overseasLimit);
        const isExpanded = expandedTeamId === ts.teamId;
        const isMine = myTeamId === ts.teamId;

        return (
          <div
            key={ts.teamId}
            className={`glass-panel overflow-hidden rounded-2xl border transition ${
              isMine ? 'border-amber-400/80' : lowPurse ? 'border-rose-500/45' : 'border-slate-700/60'
            }`}
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => setExpandedTeamId(isExpanded ? null : ts.teamId)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setExpandedTeamId(isExpanded ? null : ts.teamId);
              }}
              className="flex cursor-pointer items-center gap-3 p-3 hover:bg-white/[0.02]"
            >
              <TeamLogo teamId={ts.teamId} size={compact ? 34 : 40} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="font-display text-base font-extrabold uppercase text-white">{team.shortName}</span>
                    {isMine && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-400 px-1 py-0.5 text-[8px] font-black text-slate-950">
                        <Lock className="h-2 w-2" /> YOU
                      </span>
                    )}
                    <span className="truncate text-[10px] text-slate-400">{ts.ownerName}</span>
                    {lowPurse && <AlertTriangle className="h-3 w-3 shrink-0 text-rose-400" title="Low Purse (< ₹20 Cr)" />}
                  </div>
                  <motion.span
                    key={ts.purseLakhs}
                    initial={{ scale: 1.15, color: '#fde047' }}
                    animate={{ scale: 1, color: lowPurse ? '#fb7185' : '#6ee7b7' }}
                    className="font-mono text-xs font-extrabold"
                  >
                    {formatShortLakhs(ts.purseLakhs)}
                  </motion.span>
                </div>

                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={false}
                    animate={{ width: `${pursePct}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full rounded-full"
                    style={{ background: lowPurse ? '#f43f5e' : `linear-gradient(90deg, ${team.color}, #facc15)` }}
                  />
                </div>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-2 text-[10px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-2.5 w-2.5" /> {squadPlayers.length}/{rules.maxSquadSize}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-2.5 w-2.5 text-sky-400" /> OS {osCount}/{rules.overseasLimit}
                  </span>
                  <span className="font-mono text-slate-300">OVR {strength.overall}</span>
                </div>
              </div>
              {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </div>

            {isExpanded && (
              <div className="border-t border-slate-800/80 bg-slate-950/60 p-3 text-[11px]">
                <div className="mb-2 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-slate-900/90 p-1.5">
                    <div className="text-[9px] text-slate-400">Spent</div>
                    <div className="font-mono font-bold text-amber-300">{formatCurrency(ts.spentLakhs, true)}</div>
                  </div>
                  <div className="rounded-lg bg-slate-900/90 p-1.5">
                    <div className="text-[9px] text-slate-400">Slots Left</div>
                    <div className="font-mono font-bold text-sky-300">{slotsLeft}</div>
                  </div>
                  <div className="rounded-lg bg-slate-900/90 p-1.5">
                    <div className="text-[9px] text-slate-400">Total Purse</div>
                    <div className="font-mono font-bold text-slate-200">{formatCurrency(rules.initialPurseLakhs, true)}</div>
                  </div>
                </div>

                {/* Strength Meter */}
                <div className="mb-3 space-y-1">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Team Strength Meter</div>
                  {[
                    { label: 'BAT', val: strength.batting, col: 'bg-amber-400' },
                    { label: 'BOWL', val: strength.bowling, col: 'bg-sky-400' },
                    { label: 'AR', val: strength.allRound, col: 'bg-emerald-400' },
                    { label: 'WK', val: strength.keeping, col: 'bg-purple-400' }
                  ].map((m) => (
                    <div key={m.label} className="flex items-center gap-2">
                      <span className="w-9 font-mono text-[9px] text-slate-400">{m.label}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                        <div className={`h-full rounded-full ${m.col} transition-all duration-300`} style={{ width: `${m.val}%` }} />
                      </div>
                      <span className="w-7 text-right font-mono text-[9px] text-slate-300">{m.val}</span>
                    </div>
                  ))}
                </div>

                {/* Structured Bought Players: Batter, WK, All-Rounder, Bowler */}
                {squadPlayers.length === 0 ? (
                  <div className="py-2 text-center text-[10px] text-slate-500">
                    <Wallet className="mx-auto mb-1 h-3.5 w-3.5 opacity-60" />
                    No players signed yet.
                  </div>
                ) : (
                  <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                    {Object.entries(grouped).map(([roleLabel, list]) => {
                      if (list.length === 0) return null;
                      return (
                        <div key={roleLabel}>
                          <div className={`mb-1 flex items-center justify-between border-b pb-0.5 text-[9px] font-bold uppercase tracking-wider ${ROLE_COLORS[roleLabel]}`}>
                            <span>{roleLabel}</span>
                            <span>({list.length})</span>
                          </div>
                          <div className="space-y-1">
                            {list.map((p) => (
                              <div key={p.id} className="flex items-center justify-between gap-2 rounded-md bg-slate-900/80 px-2 py-1">
                                <span className="flex min-w-0 items-center gap-1.5 truncate text-slate-200">
                                  <CountryFlag flagCode={p.flag} country={p.country} size="sm" />
                                  <span className="truncate">{p.name}</span>
                                </span>
                                <span className="shrink-0 font-mono text-[10px] font-bold text-amber-300">
                                  {formatCurrency(playerResults[p.id]?.priceLakhs || 0, true)}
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
            )}
          </div>
        );
      })}
    </div>
  );
}
