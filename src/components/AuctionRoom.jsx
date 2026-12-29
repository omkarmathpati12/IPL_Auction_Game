import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles, Users, ArrowLeftRight, History, Trophy,
  Mic, Share2, Settings2, RotateCcw, Crown, Gavel, Lock, FlagOff, MessageSquare
} from 'lucide-react';
import { PLAYER_MAP } from '../data/players.js';
import { TEAM_MAP } from '../data/teams.js';
import { formatCurrency } from '../data/auctionRules.js';
import { PlayerCard } from './PlayerCard.jsx';
import { BidControls } from './BidControls.jsx';
import { TeamDashboard } from './TeamDashboard.jsx';
import { TeamLogo } from './TeamLogo.jsx';
import { AuctionChat } from './AuctionChat.jsx';

// Compact, single-screen responsive Auction Room:
// - Mobile/Tablet: Player + Timer + Bid Console + Switchable Tabs (Squads | Chat & Talk | Bid Tape) all fit cleanly!
// - Desktop: Left column (Stage + Bid Console) + Right column (Tabbed Squads / Chat & Talk / Bid Tape) in one viewport.
export function AuctionRoom({
  state,
  stats,
  voiceAnnouncer,
  actions,
  onOpenPool,
  onOpenTrade,
  onOpenReplay,
  onOpenShare,
  onOpenSettings
}) {
  const [rightTab, setRightTab] = useState('squads'); // 'squads' | 'chat' | 'tape'
  const player = PLAYER_MAP[state.currentPlayerId];
  const pendingTradesCount = state.trades.filter((t) => t.status === 'pending').length;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-2 pb-3 pt-1.5 sm:px-4 sm:pt-2">
      {/* Compact Broadcast Status & Toolbar */}
      <div className="glass-panel mb-2.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl px-3 py-1.5">
        <div className="flex items-center gap-2.5 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-rose-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
            Live
          </span>
          <span className="font-mono text-slate-300">
            Sold <strong className="text-emerald-400">{stats.soldCount}</strong>
          </span>
          <span className="font-mono text-slate-300">
            Unsold <strong className="text-rose-400">{stats.unsoldCount}</strong>
          </span>
          <span className="font-mono text-slate-300">
            Left <strong className="text-amber-300">{stats.remainingCount}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={onOpenPool}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-1 text-[10px] font-semibold text-slate-200 hover:border-sky-400/60"
          >
            <Users className="h-3 w-3 text-sky-400" /> Pool ({stats.totalPlayers})
          </button>

          <button
            type="button"
            onClick={() => {
              if (!state.auctionEnded) {
                actions.showToast('Trades unlock after the auction ends!', 'info');
                return;
              }
              onOpenTrade();
            }}
            className={`relative inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold ${state.auctionEnded
              ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
              : 'cursor-not-allowed border-slate-800 bg-slate-950/60 text-slate-500'
              }`}
          >
            {state.auctionEnded ? <ArrowLeftRight className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
            Trades
            {pendingTradesCount > 0 && state.auctionEnded && (
              <span className="ml-0.5 rounded-full bg-rose-500 px-1 text-[8px] font-bold text-white">{pendingTradesCount}</span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-1 text-[10px] font-semibold text-slate-200 hover:border-amber-400/60"
          >
            <History className="h-3 w-3 text-emerald-400" /> Replay
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300"
          >
            <Share2 className="h-3 w-3" /> Invite
          </button>
        </div>
      </div>

      {/* Compact Host Control Bar (only when Host Mode enabled) */}
      {state.isHost && (
        <div className="glass-gold mb-2.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl px-3 py-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
            <Crown className="h-3.5 w-3.5 text-amber-300" /> Host ({state.hostName})
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              disabled={!player || Boolean(state.rtmPrompt || state.lastSaleBanner)}
              onClick={actions.sellNow}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-40"
            >
              <Gavel className="h-3 w-3" /> {state.currentBid ? 'Sell' : 'Pass'}
            </button>
            <button
              type="button"
              disabled={stats.remainingCount <= 1}
              onClick={actions.triggerSurprise}
              className="inline-flex items-center gap-1 rounded-md border border-amber-400/50 bg-amber-500/20 px-2 py-1 text-[10px] font-bold text-amber-200 disabled:opacity-40"
            >
              <Sparkles className="h-3 w-3" /> Surprise
            </button>
            {stats.unsoldCount > 0 && (
              <button
                type="button"
                onClick={actions.requeueUnsold}
                className="inline-flex items-center gap-1 rounded-md border border-sky-400/50 bg-sky-500/15 px-2 py-1 text-[10px] font-bold text-sky-200"
              >
                <RotateCcw className="h-3 w-3" /> Unsold ({stats.unsoldCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (window.confirm('End the auction now and open the Post-Auction Trade Center?')) {
                  actions.endAuction();
                }
              }}
              className="inline-flex items-center gap-1 rounded-md border border-rose-400/50 bg-rose-500/20 px-2 py-1 text-[10px] font-bold text-rose-200"
            >
              <FlagOff className="h-3 w-3" /> End
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900/80 p-1 text-slate-300"
              title="Host Config"
            >
              <Settings2 className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {/* Single-Screen Grid: Left Stage (always visible while chatting!) + Right Tabbed Panel */}
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 lg:gap-4">
        {/* Left: Commentary + Compact PlayerCard + Compact BidControls */}
        <div className="space-y-2 lg:col-span-6">
          <div className="glass-gold flex items-center gap-2.5 rounded-xl px-3 py-1.5">
            <Mic className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <motion.p
              key={state.commentary}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              className="truncate text-[11px] font-semibold text-amber-100 sm:text-xs"
            >
              {state.commentary}
            </motion.p>
          </div>

          {player ? (
            <>
              <PlayerCard
                player={player}
                currentBid={state.currentBid}
                warTeams={state.recentTwoTeams}
                timerSeconds={state.timerSeconds}
                totalSeconds={state.rules.countdownSeconds}
                timerRunning={state.timerRunning}
              />

              <BidControls
                myTeamId={state.myTeamId}
                teamsState={state.teams}
                currentPlayerId={state.currentPlayerId}
                currentBid={state.currentBid}
                rules={state.rules}
                disabled={Boolean(state.rtmPrompt || state.lastSaleBanner || state.auctionEnded)}
                onPlaceBid={actions.placeBid}
              />
            </>
          ) : (
            <div className="glass-panel rounded-2xl p-8 text-center">
              <Trophy className="mx-auto mb-2 h-10 w-10 text-amber-400" />
              <h3 className="font-display text-2xl font-extrabold uppercase text-white">All Players Auctioned!</h3>
              <button
                type="button"
                onClick={() => actions.setScreen('results')}
                className="mt-3 rounded-xl bg-amber-500 px-5 py-2.5 font-display text-base font-extrabold uppercase text-slate-950"
              >
                View Results &amp; Trades
              </button>
            </div>
          )}
        </div>

        {/* Right: Unified Compact Tabs (Squads | Chat & Voice | Bid Tape) */}
        <div className="flex flex-col lg:col-span-6">
          <div className="mb-2 grid grid-cols-3 gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            {[
              { id: 'squads', label: `Squads (${state.participants.length})`, icon: Users },
              { id: 'chat', label: 'Chat & Talk', icon: MessageSquare },
              { id: 'tape', label: `Bid Tape (${state.currentBidsLog.length})`, icon: History }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setRightTab(id)}
                className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-bold transition sm:text-[11px] ${rightTab === id ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:bg-slate-800'
                  }`}
              >
                <Icon className="h-3 w-3" /> {label}
              </button>
            ))}
          </div>

          <div className="max-h-[210px] overflow-y-auto pr-1 sm:max-h-[300px] lg:max-h-[calc(100vh-165px)]">
            {rightTab === 'squads' && (
              <TeamDashboard
                participants={state.participants}
                teamsState={state.teams}
                playerResults={state.playerResults}
                rules={state.rules}
                myTeamId={state.myTeamId}
                compact
              />
            )}

            {rightTab === 'chat' && (
              <AuctionChat
                messages={state.chatMessages}
                myTeamId={state.myTeamId}
                isHost={state.isHost}
                voiceAnnouncer={voiceAnnouncer}
                onToggleVoiceAnnouncer={actions.toggleVoiceAnnouncer}
                onSendMessage={actions.sendChatMessage}
                onShowToast={actions.showToast}
              />
            )}

            {rightTab === 'tape' && (
              <div className="glass-panel rounded-2xl p-3">
                <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Bid Tape</div>
                <div className="space-y-1.5">
                  {state.currentBidsLog.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">No bids placed on this player yet.</div>
                  ) : (
                    state.currentBidsLog.map((b, idx) => {
                      const t = TEAM_MAP[b.teamId];
                      return (
                        <div
                          key={`${b.ts}-${idx}`}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${idx === 0 ? 'border border-amber-400/50 bg-amber-500/15' : 'bg-slate-900/75'
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <TeamLogo teamId={b.teamId} size={22} />
                            <div>
                              <div className="font-bold text-white">{t?.shortName}</div>
                              <div className="text-[10px] text-slate-400">{b.participantName}</div>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-amber-300">{formatCurrency(b.amountLakhs)}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
