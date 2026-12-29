import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Volume2, Crown, Lock, BookOpen } from 'lucide-react';
import { TEAMS, TEAM_MAP } from '../data/teams.js';
import { formatCurrency } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';
import { audioEngine } from './AudioManager.jsx';

// Strictly ONE team selected per device! No duplicate or multi-team claiming on the same device.
export function TeamSelection({
  myTeamId,
  participants,
  waitingForTeams,
  isSharedRoom,
  isRoomHost,
  isHost,
  hostName,
  aiRivalsEnabled,
  rules,
  onSelectDeviceTeam,
  onSetHostConfig,
  onStartAuction,
  onBack,
  onOpenRules
}) {
  const [ownerName, setOwnerName] = useState('');

  const handlePickTeam = (teamId) => {
    audioEngine.playTeamAnthem(teamId);
    onSelectDeviceTeam(teamId, ownerName);
  };

  const selectedTeam = myTeamId ? TEAM_MAP[myTeamId] : null;
  const selectedTeamCount = new Set(participants.map((participant) => participant.teamId)).size;

  return (
    <div className="mx-auto w-full max-w-5xl px-2.5 py-3 sm:px-6 sm:py-6">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-amber-400">
            {isSharedRoom ? 'Live Auction Room • One Franchise Per Participant' : 'Choose 1 Franchise'}
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Select Your IPL Team
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Purse: <span className="font-semibold text-amber-300">{formatCurrency(rules.initialPurseLakhs)}</span> •
            Squad: <span className="font-semibold text-sky-300">{rules.minSquadSize}–{rules.maxSquadSize}</span> •
            Only 1 team can be controlled from this device.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenRules}
          className="glass-panel inline-flex items-center gap-1.5 self-start rounded-xl px-3.5 py-2 text-xs font-semibold text-amber-300 hover:border-amber-400/50 sm:self-auto"
        >
          <BookOpen className="h-3.5 w-3.5" /> Official IPL Rules
        </button>
      </div>

      {/* Owner Name + AI Rivals + Host Mode in one compact bar */}
      <div className="glass-panel mb-4 grid grid-cols-1 gap-3 rounded-2xl p-3.5 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-5">
          <input
            type="text"
            value={ownerName}
            onChange={(e) => {
              setOwnerName(e.target.value);
              if (myTeamId) onSelectDeviceTeam(myTeamId, e.target.value);
            }}
            placeholder="Your Owner Name (e.g. Omkar)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-7 sm:justify-end">
          <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] font-bold text-amber-200">
            <input
              type="checkbox"
              checked={isHost}
              disabled={isSharedRoom}
              onChange={(e) => onSetHostConfig({ isHost: e.target.checked })}
              className="h-3.5 w-3.5 accent-amber-400"
            />
            <Crown className="h-3.5 w-3.5 text-amber-300" /> Host Mode
          </label>

          {isHost && (
            <input
              type="text"
              value={hostName}
              disabled={isSharedRoom && !isRoomHost}
              onChange={(e) => onSetHostConfig({ hostName: e.target.value })}
              placeholder="Host Name"
              className="w-28 rounded-xl border border-amber-400/40 bg-slate-950/80 px-2.5 py-2 text-xs text-white outline-none focus:border-amber-300"
            />
          )}
        </div>
      </div>

      {/* 10 Franchise Grid — Tap to lock your 1 team */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
        {TEAMS.map((team) => {
          const isMine = myTeamId === team.id;
          const owner = participants.find((participant) => participant.teamId === team.id);
          const isTaken = Boolean(owner && !isMine);
          return (
            <motion.button
              key={team.id}
              type="button"
              disabled={isTaken}
              whileHover={!isTaken ? { y: -2 } : undefined}
              whileTap={!isTaken ? { scale: 0.97 } : undefined}
              onClick={() => handlePickTeam(team.id)}
              className={`relative flex flex-col items-center rounded-xl border bg-gradient-to-br p-2.5 text-center transition sm:rounded-2xl sm:p-3 ${team.gradient} ${
                isMine
                  ? 'border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.45)] ring-1 ring-amber-300/60'
                  : isTaken
                    ? 'cursor-not-allowed border-emerald-500/50 opacity-70'
                    : 'border-slate-700/60 opacity-85 hover:border-slate-500 hover:opacity-100'
              }`}
            >
              {isMine && (
                <span className="absolute right-2 top-2 inline-flex items-center gap-0.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-[9px] font-black text-slate-950">
                  <Lock className="h-2.5 w-2.5" /> YOURS
                </span>
              )}
              {isTaken && (
                <span className="absolute right-2 top-2 rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9px] font-black text-slate-950">
                  SELECTED
                </span>
              )}

              <TeamLogo teamId={team.id} size={48} />
              <div className="mt-1.5 font-display text-base font-extrabold leading-tight text-white">{team.shortName}</div>
              <div className="line-clamp-1 text-[10px] text-slate-300">{isTaken ? owner.name : team.name}</div>
              <div className="mt-1.5 flex items-center gap-1 rounded-full bg-slate-950/60 px-2 py-0.5 text-[9px] font-medium text-slate-300">
                <Volume2 className="h-2.5 w-2.5 text-amber-300" />
                {team.motto}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Confirmation + Start */}
      <div className="mt-5 flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-xs font-semibold text-slate-300 hover:border-slate-500 sm:w-auto"
        >
          ← Back
        </button>

        <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row">
          <span className={`text-xs font-semibold ${waitingForTeams ? 'text-amber-300' : 'text-slate-400'}`}>
            {waitingForTeams
              ? `Waiting for teams: ${selectedTeamCount}/${TEAMS.length} selected`
              : `${selectedTeamCount}/${TEAMS.length} teams selected`}
          </span>
          {selectedTeam && (
            <span className="text-xs font-semibold text-emerald-300">
              Locked: <strong>{selectedTeam.name}</strong> {aiRivalsEnabled ? 'vs 9 AI Rivals' : '(Human-controlled)'}
            </span>
          )}
          <motion.button
            whileHover={myTeamId && (!isSharedRoom || isRoomHost) ? { scale: 1.02 } : undefined}
            whileTap={myTeamId && (!isSharedRoom || isRoomHost) ? { scale: 0.98 } : undefined}
            type="button"
            disabled={!myTeamId || waitingForTeams || (isSharedRoom && !isRoomHost)}
            onClick={onStartAuction}
            className="animate-border-glow flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-7 py-3 font-display text-lg font-extrabold uppercase tracking-wider text-slate-950 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {waitingForTeams
              ? 'Waiting for Teams'
              : isSharedRoom && !isRoomHost
                ? 'Waiting for Host'
                : 'Enter Live Auction'} <ArrowRight className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
