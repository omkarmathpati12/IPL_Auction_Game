import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, Sparkles, ArrowLeftRight } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { PLAYER_MAP } from '../data/players.js';
import { formatCurrency } from '../data/auctionRules.js';
import { TeamLogo } from './TeamLogo.jsx';

// Ultra-lightweight pure CSS confetti (unmounts completely when idle = 0 ongoing RAM/CPU cost)
function ConfettiBurst({ primaryColor = '#F59E0B', secondaryColor = '#38BDF8' }) {
  const pieces = useMemo(() => {
    const palette = [primaryColor, secondaryColor, '#FDE047', '#FFFFFF', '#FB7185'];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${4 + (i * 92) / 28}%`,
      color: palette[i % palette.length],
      drift: `${(i % 2 === 0 ? 1 : -1) * (25 + ((i * 19) % 85))}px`,
      spin: `${(i % 2 === 0 ? 1 : -1) * (360 + ((i * 53) % 420))}deg`,
      dur: `${2.1 + (i % 5) * 0.25}s`,
      delay: `${(i % 6) * 0.06}s`,
      w: i % 3 === 0 ? 10 : 7,
      h: i % 3 === 0 ? 6 : 12
    }));
  }, [primaryColor, secondaryColor]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute top-0 rounded-sm"
          style={{
            left: p.left,
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
            '--drift': p.drift,
            '--spin': p.spin,
            '--cdur': p.dur,
            '--cdelay': p.delay
          }}
        />
      ))}
    </div>
  );
}

export function CelebrationOverlays({ banner, surpriseActive, onSkip }) {
  const soldTeam = banner?.teamId ? TEAM_MAP[banner.teamId] : null;
  const bannerPlayer = banner?.playerId ? PLAYER_MAP[banner.playerId] : null;
  const surprisePlayer = surpriseActive?.playerId ? PLAYER_MAP[surpriseActive.playerId] : null;

  return (
    <>
      <AnimatePresence>
        {banner && (banner.type === 'sold' || banner.type === 'unsold') && (
          <motion.div
            key={`banner-${banner.ts}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onSkip}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            {banner.type === 'sold' && soldTeam && (
              <ConfettiBurst primaryColor={soldTeam.color} secondaryColor={soldTeam.secondaryColor} />
            )}

            <motion.div
              initial={{ scale: 0.72, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border p-6 text-center shadow-2xl sm:p-8"
              style={{
                borderColor: banner.type === 'sold' ? `${soldTeam?.color || '#f59e0b'}aa` : 'rgba(244,63,94,0.6)',
                background:
                  banner.type === 'sold' && soldTeam
                    ? `radial-gradient(circle at 50% 0%, ${soldTeam.color}55, rgba(4,7,17,0.96) 65%)`
                    : 'radial-gradient(circle at 50% 0%, rgba(225,29,72,0.35), rgba(4,7,17,0.96) 65%)'
              }}
            >
              {/* Animated hammer strike */}
              <motion.div
                initial={{ rotate: -55, y: -22 }}
                animate={{ rotate: 12, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 14, delay: 0.08 }}
                className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/15"
              >
                <Gavel className={`h-9 w-9 ${banner.type === 'sold' ? 'text-amber-300' : 'text-rose-400'}`} />
              </motion.div>

              {banner.type === 'sold' && soldTeam ? (
                <>
                  <div className="mb-1 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
                    {banner.viaRTM ? 'Right To Match Activated!' : soldTeam.motto}
                  </div>
                  <h2 className="font-display text-5xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
                    SOLD!
                  </h2>
                  <p className="mt-1 text-lg font-semibold text-slate-200">{bannerPlayer?.name}</p>

                  <div className="my-5 flex items-center justify-center gap-4">
                    <TeamLogo teamId={soldTeam.id} size={64} showRing />
                    <div className="text-left">
                      <div className="text-xs uppercase tracking-widest text-slate-400">Sold To</div>
                      <div className="font-display text-2xl font-bold text-white">{soldTeam.name}</div>
                      <div className="font-mono text-2xl font-bold text-amber-300">{formatCurrency(banner.amountLakhs)}</div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-1 text-xs font-bold uppercase tracking-[0.28em] text-rose-300">No Bids Received</div>
                  <h2 className="font-display text-5xl font-extrabold uppercase tracking-wide text-rose-400 sm:text-6xl">
                    UNSOLD
                  </h2>
                  <p className="mt-2 text-lg font-semibold text-slate-200">{bannerPlayer?.name}</p>
                  <p className="mt-1 text-xs text-slate-400">Can return in the Accelerated Round</p>
                </>
              )}

              <p className="mt-4 text-[11px] text-slate-400">Advancing to next player... (click to skip)</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trade toast banner */}
      <AnimatePresence>
        {banner?.type === 'trade' && (
          <motion.div
            key={`trade-${banner.ts}`}
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            className="glass-gold fixed left-1/2 top-20 z-[85] flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3 shadow-2xl"
          >
            <ArrowLeftRight className="h-5 w-5 text-amber-300" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">Trade Confirmed</div>
              <div className="text-xs font-semibold text-white">{banner.summary}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Surprise Wildcard entry overlay */}
      <AnimatePresence>
        {surprisePlayer && (
          <motion.div
            key={`surprise-${surpriseActive.ts}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[82] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 1.15, opacity: 0 }}
              className="glass-gold rounded-3xl px-8 py-6 text-center"
            >
              <Sparkles className="mx-auto mb-2 h-10 w-10 text-amber-300" />
              <div className="text-xs font-bold uppercase tracking-[0.3em] text-sky-300">Surprise Wildcard Entry</div>
              <div className="mt-1 font-display text-4xl font-extrabold uppercase text-gold-shimmer sm:text-5xl">
                {surprisePlayer.name}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-300">
                {surprisePlayer.category} • {surprisePlayer.country} • Base {formatCurrency(surprisePlayer.basePrice)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
