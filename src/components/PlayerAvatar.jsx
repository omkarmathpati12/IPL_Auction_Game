import React, { useEffect, useState } from 'react';
import { TEAM_MAP } from '../data/teams.js';
import { fetchPlayerPhoto, getCachedPlayerPhoto } from '../utils/playerImageApi.js';
import { CountryFlag } from './CountryFlag.jsx';

// Fetches authentic real player portrait photos via Wikipedia REST API (cached locally),
// with instant crisp broadcast silhouette portrait fallback if offline or missing.
export function PlayerAvatar({ player, size = 'lg', accentTeamId = null, className = '' }) {
  const [photoUrl, setPhotoUrl] = useState(() => getCachedPlayerPhoto(player));
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setImgFailed(false);
    const cached = getCachedPlayerPhoto(player);
    setPhotoUrl(cached);
    if (!cached && player) {
      fetchPlayerPhoto(player).then((url) => {
        if (active && url) setPhotoUrl(url);
      });
    }
    return () => {
      active = false;
    };
  }, [player?.id]);

  if (!player) return null;

  const team = TEAM_MAP[accentTeamId || player.previousTeam] || TEAM_MAP.CSK;
  const showPhoto = Boolean(photoUrl && !imgFailed);

  const sizeClass =
    size === 'xl'
      ? 'h-48 w-40 sm:h-56 sm:w-48'
      : size === 'lg'
        ? 'h-36 w-32 sm:h-44 sm:w-36'
        : size === 'md'
          ? 'h-20 w-18'
          : 'h-12 w-12';

  const jerseySize = size === 'xl' ? 'text-5xl' : size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-xl' : 'text-sm';

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl ${sizeClass} ${className}`}
      style={{
        boxShadow: `0 12px 32px -12px ${team.color}99, inset 0 1px 0 rgba(255,255,255,0.2)`
      }}
    >
      {/* Dynamic broadcast backdrop */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background: `radial-gradient(circle at 50% 25%, ${team.color}66 0%, #071022 70%, #03060f 100%)`
        }}
      />
      <div className="broadcast-grid absolute inset-0 opacity-50" />

      {showPhoto ? (
        <img
          src={photoUrl}
          alt={player.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="relative z-10 h-full w-full object-cover object-top"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-end">
          {size !== 'sm' && (
            <span
              className={`pointer-events-none absolute top-2 font-display font-extrabold leading-none tracking-tighter opacity-15 ${jerseySize}`}
              style={{ color: team.accent || '#fef08a' }}
            >
              #{player.jersey}
            </span>
          )}
          <svg
            viewBox="0 0 140 160"
            className="h-[88%] w-[92%] drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`j-${player.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={team.color} />
                <stop offset="100%" stopColor={team.secondaryColor || '#0f172a'} />
              </linearGradient>
            </defs>
            <path
              d="M12 160 C14 118, 34 102, 52 97 L70 112 L88 97 C106 102, 126 118, 128 160 Z"
              fill={`url(#j-${player.id})`}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
            />
            <path d="M52 97 L70 120 L88 97 L80 93 L70 107 L60 93 Z" fill="#fef08a" opacity="0.88" />
            <rect x="60" y="76" width="20" height="24" rx="8" fill="#cbd5e1" opacity="0.85" />
            <ellipse cx="70" cy="56" rx="22" ry="26" fill="#e2e8f0" />
            <path d="M48 52 C48 31, 92 31, 92 52 C88 42, 74 37, 56 41 C51 43, 49 48, 48 52 Z" fill="#1e293b" />
            <text
              x="70"
              y="148"
              textAnchor="middle"
              fill="#ffffff"
              fontFamily="Barlow Condensed, sans-serif"
              fontWeight="800"
              fontSize={size === 'sm' ? '26' : '22'}
            >
              {player.initials}
            </text>
          </svg>
        </div>
      )}

      {/* Subtle bottom gradient overlay for readability when real photo renders */}
      {showPhoto && size !== 'sm' && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-slate-950/90 to-transparent" />
      )}

      {/* Real Country Flag badge */}
      {size !== 'sm' && (
        <div className="absolute left-2 top-2 z-20 drop-shadow-md">
          <CountryFlag flagCode={player.flag} country={player.country} size="md" />
        </div>
      )}

      {/* Overseas indicator */}
      {size !== 'sm' && player.isOverseas && (
        <span className="absolute right-2 top-2 z-20 rounded bg-sky-500/95 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow">
          OS
        </span>
      )}
    </div>
  );
}
