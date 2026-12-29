import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Check, X, History, Send } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { formatCurrency } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';

export function TradeCenter({ participants, teamsState, trades, rules, onProposeTrade, onResolveTrade, onClose }) {
  const activeIds = participants.map((p) => p.teamId);
  const [fromTeamId, setFromTeamId] = useState(activeIds[0] || 'CSK');
  const [toTeamId, setToTeamId] = useState(activeIds[1] || 'MI');
  const [offeredPlayerId, setOfferedPlayerId] = useState('');
  const [requestedPlayerId, setRequestedPlayerId] = useState('');
  const [cashCr, setCashCr] = useState('0');
  const [error, setError] = useState('');

  const fromTeam = teamsState[fromTeamId];
  const toTeam = teamsState[toTeamId];
  const fromPlayers = (fromTeam?.playerIds || []).map((id) => PLAYER_MAP[id]).filter(Boolean);
  const toPlayers = (toTeam?.playerIds || []).map((id) => PLAYER_MAP[id]).filter(Boolean);

  const handlePropose = (e) => {
    e.preventDefault();
    setError('');
    if (rules.enableTradesAfterAuction === false) {
      setError('Trading is disabled in Auction Rules.');
      return;
    }
    if (fromTeamId === toTeamId) {
      setError('Select two different franchises.');
      return;
    }
    if (!offeredPlayerId) {
      setError('Choose a player to trade away.');
      return;
    }
    const cashLakhs = Math.round((parseFloat(cashCr) || 0) * 100);
    if (cashLakhs > (fromTeam?.purseLakhs || 0)) {
      setError(`${fromTeamId} does not have enough purse for that cash sweetener.`);
      return;
    }
    if (cashLakhs < 0 && Math.abs(cashLakhs) > (toTeam?.purseLakhs || 0)) {
      setError(`${toTeamId} does not have enough purse to pay that cash.`);
      return;
    }
    // Check squad capacity if one-way player + cash
    if (!requestedPlayerId && (toTeam?.playerIds.length || 0) >= rules.maxSquadSize) {
      setError(`${toTeamId} squad is already full (${rules.maxSquadSize}).`);
      return;
    }
    onProposeTrade({ fromTeamId, toTeamId, offeredPlayerId, requestedPlayerId: requestedPlayerId || null, cashFromToToLakhs: cashLakhs });
    setOfferedPlayerId('');
    setRequestedPlayerId('');
    setCashCr('0');
  };

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-amber-400/35"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ArrowLeftRight className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">Trade Center</h2>
              <p className="text-[11px] text-slate-400">Player-for-player swaps & player-plus-cash franchise deals</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-rose-400 hover:text-rose-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Propose Trade Form */}
          <form onSubmit={handlePropose} className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-300">Propose New Trade</div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <label className="text-[10px] font-bold uppercase text-slate-400">Sending Team</label>
                <div className="flex items-center gap-2">
                  <TeamLogo teamId={fromTeamId} size={30} />
                  <select
                    value={fromTeamId}
                    onChange={(e) => {
                      setFromTeamId(e.target.value);
                      setOfferedPlayerId('');
                    }}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white outline-none"
                  >
                    {activeIds.map((id) => (
                      <option key={id} value={id}>{TEAM_MAP[id]?.name} ({formatCurrency(teamsState[id]?.purseLakhs || 0, true)})</option>
                    ))}
                  </select>
                </div>
                <select
                  value={offeredPlayerId}
                  onChange={(e) => setOfferedPlayerId(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white outline-none"
                >
                  <option value="">Select player to send...</option>
                  {fromPlayers.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.role}{p.isOverseas ? ', OS' : ''})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <label className="text-[10px] font-bold uppercase text-slate-400">Receiving Team</label>
                <div className="flex items-center gap-2">
                  <TeamLogo teamId={toTeamId} size={30} />
                  <select
                    value={toTeamId}
                    onChange={(e) => {
                      setToTeamId(e.target.value);
                      setRequestedPlayerId('');
                    }}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white outline-none"
                  >
                    {activeIds.map((id) => (
                      <option key={id} value={id}>{TEAM_MAP[id]?.name} ({formatCurrency(teamsState[id]?.purseLakhs || 0, true)})</option>
                    ))}
                  </select>
                </div>
                <select
                  value={requestedPlayerId}
                  onChange={(e) => setRequestedPlayerId(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white outline-none"
                >
                  <option value="">All-cash / No player in return</option>
                  {toPlayers.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.role}{p.isOverseas ? ', OS' : ''})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="mb-1 block text-[10px] font-bold uppercase text-slate-400">
                  Cash Adjustment (₹ Cr) — positive means {fromTeamId} pays {toTeamId}
                </label>
                <input
                  type="number"
                  step="0.25"
                  value={cashCr}
                  onChange={(e) => setCashCr(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-400"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-amber-400"
              >
                <Send className="h-3.5 w-3.5" /> Send Trade Proposal
              </button>
            </div>
            {error && <p className="mt-2 text-xs font-semibold text-rose-400">{error}</p>}
          </form>

          {/* Trade Proposals & History */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-300">
              <History className="h-3.5 w-3.5 text-sky-400" /> Trade Proposals & History ({trades.length})
            </div>
            {trades.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-500">
                No trades proposed yet. Sign players first, then build blockbuster deals here!
              </div>
            ) : (
              <div className="space-y-2">
                {trades.map((tr) => {
                  const offered = PLAYER_MAP[tr.offeredPlayerId];
                  const requested = tr.requestedPlayerId ? PLAYER_MAP[tr.requestedPlayerId] : null;
                  return (
                    <div key={tr.id} className="flex flex-col justify-between gap-3 rounded-xl border border-slate-700/70 bg-slate-900/70 p-3 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <TeamLogo teamId={tr.fromTeamId} size={30} />
                        <ArrowLeftRight className="h-4 w-4 text-amber-400" />
                        <TeamLogo teamId={tr.toTeamId} size={30} />
                        <div className="text-xs">
                          <div className="font-semibold text-white">
                            {tr.fromTeamId} gives <span className="text-amber-300">{offered?.name}</span>
                            {requested ? (
                              <> for <span className="text-sky-300">{requested.name}</span></>
                            ) : (
                              ' (cash deal)'
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Cash: {tr.cashFromToToLakhs ? formatCurrency(Math.abs(tr.cashFromToToLakhs)) : '₹0'}
                            {tr.cashFromToToLakhs > 0 ? ` (${tr.fromTeamId} → ${tr.toTeamId})` : tr.cashFromToToLakhs < 0 ? ` (${tr.toTeamId} → ${tr.fromTeamId})` : ''}
                          </div>
                        </div>
                      </div>

                      {tr.status === 'pending' ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onResolveTrade(tr.id, true)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-emerald-400"
                          >
                            <Check className="h-3.5 w-3.5" /> Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => onResolveTrade(tr.id, false)}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/50 bg-rose-500/15 px-3 py-1.5 text-[11px] font-bold text-rose-300 hover:bg-rose-500/25"
                          >
                            <X className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`self-start rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase sm:self-center ${
                            tr.status === 'accepted' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {tr.status}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
