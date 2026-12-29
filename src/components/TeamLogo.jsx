import React from 'react';
import { TEAM_MAP } from '../data/teams.js';

// Premium vector crests for all 10 IPL franchises — zero external image failures, ultra-low memory.
export function TeamLogo({ teamId, size = 44, className = '', showRing = false }) {
  const team = TEAM_MAP[teamId] || TEAM_MAP.CSK;
  const s = size;

  const badgeShape = () => {
    switch (team.id) {
      case 'CSK':
        return (
          <>
            <polygon points="50,6 90,28 84,74 50,94 16,74 10,28" fill="#FDB913" stroke="#FEF08A" strokeWidth="4" />
            <polygon points="50,14 82,32 77,70 50,86 23,70 18,32" fill="#004BA0" opacity="0.22" />
            <path d="M35 32 L50 22 L65 32 L59 42 L50 37 L41 42 Z" fill="#004BA0" />
            <text x="50" y="64" textAnchor="middle" fill="#00337C" fontWeight="900" fontSize="24" fontFamily="Barlow Condensed, sans-serif">CSK</text>
          </>
        );
      case 'MI':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill="#004BA0" stroke="#D1AB3E" strokeWidth="4" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M50 16 L58 34 L76 34 L62 46 L67 64 L50 53 L33 64 L38 46 L24 34 L42 34 Z" fill="#D1AB3E" opacity="0.32" />
            <text x="50" y="60" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="28" fontFamily="Barlow Condensed, sans-serif">MI</text>
          </>
        );
      case 'RCB':
        return (
          <>
            <path d="M50 6 L88 22 L82 68 L50 94 L18 68 L12 22 Z" fill="#18181B" stroke="#C5A059" strokeWidth="4" />
            <path d="M50 14 L80 27 L75 64 L50 86 L25 64 L20 27 Z" fill="#EC1C24" opacity="0.92" />
            <path d="M36 28 L50 20 L64 28 L56 36 L50 32 L44 36 Z" fill="#C5A059" />
            <text x="50" y="62" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="24" fontFamily="Barlow Condensed, sans-serif">RCB</text>
          </>
        );
      case 'KKR':
        return (
          <>
            <path d="M50 6 L90 26 L80 76 L50 94 L20 76 L10 26 Z" fill="#3B1D5E" stroke="#D4AF37" strokeWidth="4" />
            <path d="M34 22 L44 34 L50 18 L56 34 L66 22 L62 39 L38 39 Z" fill="#D4AF37" />
            <text x="50" y="67" textAnchor="middle" fill="#FDE68A" fontWeight="900" fontSize="24" fontFamily="Barlow Condensed, sans-serif">KKR</text>
          </>
        );
      case 'RR':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill="#EA1A85" stroke="#254AA5" strokeWidth="5" />
            <circle cx="50" cy="50" r="35" fill="#BE185D" opacity="0.45" />
            <path d="M36 28 L44 38 L50 24 L56 38 L64 28 L61 42 L39 42 Z" fill="#FEF08A" />
            <text x="50" y="67" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="27" fontFamily="Barlow Condensed, sans-serif">RR</text>
          </>
        );
      case 'SRH':
        return (
          <>
            <polygon points="50,5 86,25 86,75 50,95 14,75 14,25" fill="#111827" stroke="#FF6B1A" strokeWidth="4" />
            <path d="M22 44 Q50 14 78 44" fill="none" stroke="#FF6B1A" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="40" r="8" fill="#FDBA74" />
            <text x="50" y="70" textAnchor="middle" fill="#FF6B1A" fontWeight="900" fontSize="24" fontFamily="Barlow Condensed, sans-serif">SRH</text>
          </>
        );
      case 'DC':
        return (
          <>
            <path d="M50 6 L88 22 L80 74 L50 94 L20 74 L12 22 Z" fill="#17479E" stroke="#EF4123" strokeWidth="4" />
            <path d="M20 42 L80 42" stroke="#EF4123" strokeWidth="3" opacity="0.8" />
            <circle cx="50" cy="29" r="6" fill="#FFFFFF" opacity="0.9" />
            <text x="50" y="67" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="27" fontFamily="Barlow Condensed, sans-serif">DC</text>
          </>
        );
      case 'PBKS':
        return (
          <>
            <path d="M50 6 L88 22 L84 72 L50 94 L16 72 L12 22 Z" fill="#DD1F2D" stroke="#D7D8DA" strokeWidth="4" />
            <path d="M35 28 L50 18 L65 28 L58 38 L50 33 L42 38 Z" fill="#FDE68A" />
            <text x="50" y="64" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="20" fontFamily="Barlow Condensed, sans-serif">PBKS</text>
          </>
        );
      case 'GT':
        return (
          <>
            <polygon points="50,6 92,38 74,90 26,90 8,38" fill="#1B2133" stroke="#C5A059" strokeWidth="4" />
            <polygon points="50,18 78,42 66,80 34,80 22,42" fill="#0F172A" opacity="0.7" />
            <path d="M38 35 L54 24 L48 39 L62 39 L44 54 L49 41 L38 41 Z" fill="#C5A059" opacity="0.65" />
            <text x="50" y="70" textAnchor="middle" fill="#FDE68A" fontWeight="900" fontSize="26" fontFamily="Barlow Condensed, sans-serif">GT</text>
          </>
        );
      case 'LSG':
      default:
        return (
          <>
            <circle cx="50" cy="50" r="44" fill="#00A8E8" stroke="#F37021" strokeWidth="4" />
            <path d="M22 44 L50 26 L78 44" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
            <text x="50" y="63" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="24" fontFamily="Barlow Condensed, sans-serif">LSG</text>
          </>
        );
    }
  };

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${showRing ? 'rounded-full p-0.5 ring-2 ring-amber-400/60' : ''} ${className}`}
      style={{ width: s, height: s }}
      title={team.name}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-lg" aria-label={team.name}>
        {badgeShape()}
      </svg>
    </div>
  );
}
