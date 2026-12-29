import React from 'react';
import { Gavel, AlertTriangle, Lock } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { formatCurrency, getMinimumNextBid } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';

// Ultra-clean, zero-lag single BID button that auto-increments by official IPL slabs.
export function BidControls({
  myTeamId,
  teamsState,
  currentPlayerId,
  currentBid,
  rules,
  disabled,
  onPlaceBid
}) {
  const player = PLAYER_MAP[currentPlayerId];
  const myTeamState = myTeamId ? teamsState[myTeamId] : null;
  const myTeam = myTeamId ? TEAM_MAP[myTeamId] : null;

  if (!player || !myTeamId || !myTeamState || !myTeam) return null;

  const nextBidLakhs = getMinimumNextBid(currentBid?.amountLakhs || 0, player.basePrice, Boolean(currentBid));
  const osCount = myTeamState.playerIds.filter((pid) => PLAYER_MAP[pid]?.isOverseas).length;
  const purseLow = myTeamState.purseLakhs < 2000;
  const squadFull = myTeamState.playerIds.length >= rules.maxSquadSize;
  const osFull = player.isOverseas && osCount >= rules.overseasLimit;
  const cantAfford = nextBidLakhs > myTeamState.purseLakhs;
  const isLeading = currentBid?.teamId === myTeamId;

  const isDisabled = disabled || cantAfford || squadFull || osFull || isLeading;

  return (
    <div
      className="glass-panel rounded-2xl border p-2.5 sm:p-4"
      style={{ borderColor: `${myTeam.color}70` }}
    >
      {/* Compact team status row */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <TeamLogo teamId={myTeam.id} size={24} />
          <span className="font-display text-base font-extrabold uppercase text-white sm:text-lg">{myTeam.shortName}</span>
          <span className="inline-flex items-center gap-0.5 rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">
            <Lock className="h-2.5 w-2.5" /> Locked
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-400">
            Squad {myTeamState.playerIds.length}/{rules.maxSquadSize}
          </span>
          <span className={purseLow ? 'font-bold text-rose-400' : 'font-bold text-emerald-300'}>
            {formatCurrency(myTeamState.purseLakhs)}
          </span>
        </div>
      </div>

      {/* Warnings */}
      {(purseLow || squadFull || osFull || cantAfford) && (
        <div className="mb-2.5 flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>
            {squadFull
              ? `Squad full (${rules.maxSquadSize}).`
              : osFull
                ? `Overseas limit (${rules.overseasLimit}) reached.`
                : cantAfford
                  ? `Insufficient purse for ${formatCurrency(nextBidLakhs)}.`
                  : `Low purse warning (< ₹20 Cr)!`}
          </span>
        </div>
      )}

      {/* Single Auto-Increment BID Button */}
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => onPlaceBid(nextBidLakhs)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-2.5 font-display text-lg font-extrabold uppercase tracking-wider text-slate-950 shadow-lg transition-transform duration-100 active:scale-[0.98] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 sm:rounded-2xl sm:py-3.5 sm:text-2xl"
      >
        <Gavel className="h-5 w-5" />
        {isLeading
          ? `${myTeam.shortName} Holds Highest Bid (${formatCurrency(currentBid.amountLakhs)})`
          : currentBid
            ? `BID ${formatCurrency(nextBidLakhs)} (${myTeam.shortName})`
            : `OPEN BID ${formatCurrency(nextBidLakhs)} (${myTeam.shortName})`}
      </button>
    </div>
  );
}
