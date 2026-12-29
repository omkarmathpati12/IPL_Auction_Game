import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Flame } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { formatCurrency } from '../data/auctionRules.js';
import { fetchPlayerProfile, getCachedPlayerBio } from '../utils/playerImageApi.js';
import { PlayerAvatar } from './PlayerAvatar.jsx';
import { TeamLogo } from './TeamLogo.jsx';
import { CountryFlag } from './CountryFlag.jsx';
import { CountdownTimer } from './CountdownTimer.jsx';

// Compact, single-screen broadcast Player Card with integrated Countdown Timer & live API bio!
export function PlayerCard({
  player,
  currentBid,
  warTeams = [],
  timerSeconds,
  totalSeconds,
  timerRunning
}) {
  const [bio, setBio] = useState(() => getCachedPlayerBio(player));

  useEffect(() => {
    let active = true;
    const cached = getCachedPlayerBio(player);
    setBio(cached);
    if (player && !cached) {
      fetchPlayerProfile(player).then((res) => {
        if (active && res?.bio) setBio(res.bio);
      });
    }
    return () => {
      active = false;
    };
  }, [player?.id]);

  if (!player) return null;

  const leaderTeam = currentBid?.teamId ? TEAM_MAP[currentBid.teamId] : null;
  const prevTeam = player.previousTeam ? TEAM_MAP[player.previousTeam] : null;
  const inWar = warTeams.length === 2;

  return (
    <motion.div
      key={player.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border p-2 shadow-2xl sm:max-w-[500px] sm:p-2.5"
      style={{
        borderColor: leaderTeam ? `${leaderTeam.color}99` : 'rgba(245, 158, 11, 0.35)',
        background: leaderTeam
          ? `linear-gradient(145deg, ${leaderTeam.color}26 0%, rgba(10,16,35,0.93) 50%, rgba(5,8,19,0.97) 100%)`
          : 'linear-gradient(145deg, rgba(16,28,58,0.9) 0%, rgba(6,10,24,0.97) 100%)'
      }}
    >
      {/* Top Meta Row */}
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
            {player.category}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900/80 px-2 py-0.5 text-[9px] font-semibold uppercase text-slate-300">
            {player.role}
          </span>
          {prevTeam && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 text-[9px] font-bold text-slate-200">
              <TeamLogo teamId={prevTeam.id} size={14} />
              Prev {prevTeam.shortName}
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1 rounded-md bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-amber-300">
          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
          {player.rating} OVR
        </div>
      </div>

      {/* Compact Main Row: Portrait + Identity/Stats + Inline Countdown Timer */}
      <div className="flex items-center gap-2 sm:gap-3">
        <PlayerAvatar
          player={player}
          size="md"
          accentTeamId={leaderTeam?.id || player.previousTeam}
          className="!h-16 !w-14 sm:!h-20 sm:!w-16"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            <CountryFlag flagCode={player.flag} country={player.country} size="sm" />
            <span className="truncate">{player.country} • {player.age}y</span>
          </div>
          <h2 className="truncate font-display text-lg font-extrabold uppercase leading-none tracking-tight text-white sm:text-2xl">
            {player.name}
          </h2>
          {bio ? (
            <p className="mt-0.5 truncate text-[9px] italic text-sky-200/80">{bio}</p>
          ) : (
            <div className="mt-0.5 truncate text-[9px] text-slate-400">
              {player.battingStyle}{player.bowlingStyle !== '-' ? ` • ${player.bowlingStyle}` : ''}
            </div>
          )}

          {/* Ultra-compact 1-row 6-stat strip */}
          <div className="mt-1 grid grid-cols-6 gap-0.5 sm:gap-1">
            {[
              { label: 'M', val: player.matches },
              { label: 'R', val: player.runs },
              { label: 'SR', val: player.strikeRate || '-' },
              { label: 'AVG', val: player.average || '-' },
              { label: 'W', val: player.wickets },
              { label: 'EC', val: player.economy || '-' }
            ].map((st) => (
              <div key={st.label} className="rounded border border-slate-700/60 bg-slate-950/70 py-0.5 text-center">
                <div className="text-[7px] font-bold uppercase text-slate-400">{st.label}</div>
                <div className="font-mono text-[9px] font-bold text-white sm:text-[10px]">{st.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Integrated Compact Timer right inside the card */}
        <div className="shrink-0">
          <CountdownTimer
            seconds={timerSeconds}
            totalSeconds={totalSeconds}
            running={timerRunning}
            hasBid={Boolean(currentBid)}
          />
        </div>
      </div>

      {/* Live Bid Strip */}
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700/60 bg-slate-950/80 px-2.5 py-1.5">
        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Base: </span>
          <span className="font-mono text-xs font-bold text-slate-200">{formatCurrency(player.basePrice, true)}</span>
        </div>

        <div className="flex items-center gap-2">
          {leaderTeam ? (
            <>
              <TeamLogo teamId={leaderTeam.id} size={26} showRing />
              <div className="leading-tight">
                <div className="text-[9px] font-bold uppercase text-emerald-400">Highest Bid</div>
                <div className="font-display text-sm font-extrabold text-white">{leaderTeam.shortName}</div>
              </div>
            </>
          ) : (
            <span className="text-[11px] font-semibold text-slate-400">Waiting for opening bid...</span>
          )}
        </div>

        <motion.div
          key={currentBid?.amountLakhs || 0}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          className="font-mono text-lg font-extrabold text-amber-300 sm:text-2xl"
        >
          {currentBid ? formatCurrency(currentBid.amountLakhs) : 'NO BIDS'}
        </motion.div>
      </div>

      {/* Auction War Mode indicator */}
      {inWar && (
        <div className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1">
          <TeamLogo teamId={warTeams[0]} size={18} />
          <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
            <Flame className="h-3 w-3 text-rose-400" />
            {warTeams[0]} vs {warTeams[1]} War
          </span>
          <TeamLogo teamId={warTeams[1]} size={18} />
        </div>
      )}
    </motion.div>
  );
}
