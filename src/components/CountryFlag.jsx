import React, { useState } from 'react';
import { getFlagUrl } from '../data/auctionRules.js';

// Real country flags via flagcdn.com with crisp SVG fallback for West Indies ('WI') or offline mode.
export function CountryFlag({ flagCode, country, size = 'sm', className = '' }) {
  const [failed, setFailed] = useState(false);
  const url = getFlagUrl(flagCode);

  const dims = size === 'md' ? 'h-4 w-6' : 'h-3 w-4.5';

  if (flagCode === 'WI' || !url || failed) {
    if (flagCode === 'WI') {
      return (
        <span
          title={country || 'West Indies'}
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-white/25 bg-[#7B0041] text-[7px] font-black tracking-tighter text-[#FCD116] shadow ${dims} ${className}`}
        >
          WI
        </span>
      );
    }
    return (
      <span
        title={country || flagCode}
        className={`inline-flex shrink-0 items-center justify-center rounded-[2px] border border-white/25 bg-slate-800 px-1 text-[7px] font-bold text-slate-200 ${dims} ${className}`}
      >
        {flagCode || '??'}
      </span>
    );
  }

  return (
    <img
      src={url}
      alt={country || flagCode}
      title={country || flagCode}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`inline-block shrink-0 rounded-[2px] border border-white/25 object-cover shadow ${dims} ${className}`}
    />
  );
}
