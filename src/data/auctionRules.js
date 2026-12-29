// All monetary values are stored in LAKHS (1 Crore = 100 Lakhs) to prevent floating-point rounding drift!
// Example: ₹120 Crore = 12000 Lakhs, ₹20 Lakh = 20 Lakhs, ₹2 Crore = 200 Lakhs.

export const DEFAULT_RULES = {
  initialPurseLakhs: 12000, // ₹120 Cr
  countdownSeconds: 10,
  maxTeams: 10,
  rtmCardsPerTeam: 0,
  minSquadSize: 18,
  maxSquadSize: 25,
  overseasLimit: 8,
  playingXIOverseasLimit: 4,
  enableTradesAfterAuction: true,
  autoNextDelayMs: 2800,
  bidIncrements: [
    { label: '+₹20L', value: 20 },
    { label: '+₹25L', value: 25 },
    { label: '+₹50L', value: 50 },
    { label: '+₹1Cr', value: 100 },
    { label: '+₹2Cr', value: 200 }
  ]
};

export const OFFICIAL_IPL_RULES = [
  {
    title: 'Purse & Salary Cap',
    badge: '₹120 Cr',
    detail: 'Each of the 10 franchises begins the Mega Auction with a total purse of ₹120 Crore. Teams cannot bid beyond their remaining balance.'
  },
  {
    title: 'Squad Composition',
    badge: '18 – 25',
    detail: 'A valid IPL franchise squad must have a minimum of 18 players and a maximum of 25 players (including Indian & overseas signings).'
  },
  {
    title: 'Overseas Player Cap',
    badge: 'Max 8',
    detail: 'Each franchise may sign up to 8 overseas players in its full squad, with at most 4 overseas players permitted in a match Playing XI.'
  },
  {
    title: 'One Team Per Owner',
    badge: 'No Duplicates',
    detail: 'Every participant chooses one unique franchise. Duplicate team assignments are strictly disabled, and your paddle can only bid for your chosen team.'
  },
  {
    title: 'Strict 10s Countdown',
    badge: '10 Seconds',
    detail: 'Once a player enters the block, the auction clock counts down continuously from 10 to 0 with no pause/resume button. Every valid bid resets the clock back to 10.'
  },
  {
    title: 'Official Bid Increment Slabs',
    badge: '₹20L / ₹25L / ₹50L',
    detail: 'Bids rise in minimum steps of ₹20 Lakh below ₹1 Cr, ₹25 Lakh between ₹1 Cr and ₹5 Cr, and ₹50 Lakh above ₹5 Cr (plus quick +₹1 Cr / +₹2 Cr jumps).'
  },
  {
    title: 'Post-Auction Trade Window',
    badge: 'After Auction',
    detail: 'The Trade Center unlocks strictly after the auction ends, enabling valid player-for-player and player-plus-cash deals that obey purse & overseas caps.'
  },
  {
    title: 'Unique Lineup & Accelerated Round',
    badge: 'Dynamic Sets',
    detail: 'Every new auction generates a freshly shuffled realistic set order (Marquee first, followed by randomized specialist sets). Unsold players can return in the Accelerated Round.'
  }
];

export function formatCurrency(lakhs, compact = false) {
  const num = Number(lakhs) || 0;
  if (num >= 100) {
    const cr = num / 100;
    const formatted = Number.isInteger(cr) ? cr.toString() : cr.toFixed(2).replace(/\.?0+$/, '');
    return compact ? `₹${formatted}Cr` : `₹${formatted} Cr`;
  }
  return compact ? `₹${num}L` : `₹${num} L`;
}

export function formatShortLakhs(lakhs) {
  return formatCurrency(lakhs, true);
}

export function getMinimumNextBid(currentBidLakhs, basePriceLakhs, hasBid) {
  if (!hasBid) return basePriceLakhs;
  if (currentBidLakhs < 100) return currentBidLakhs + 20;
  if (currentBidLakhs < 500) return currentBidLakhs + 25;
  return currentBidLakhs + 50;
}

export function generateInviteCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'IPL27-';
  const randomValues = new Uint32Array(8);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(randomValues);
  else randomValues.forEach((_, index) => {
    randomValues[index] = Math.floor(Math.random() * 0x100000000);
  });
  for (const value of randomValues) {
    code += chars.charAt(value % chars.length);
  }
  return code;
}

export function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Guarantees a unique realistic IPL auction lineup every single auction (Marquee first, shuffled specialist sets after).
export function buildUniqueAuctionQueue(players) {
  const marquee = fisherYatesShuffle(players.filter((p) => p.category === 'Marquee Players').map((p) => p.id));
  const otherCats = [
    'Batters',
    'All-Rounders',
    'Wicketkeepers',
    'Fast Bowlers',
    'Spin Bowlers',
    'Overseas Players',
    'Uncapped Players'
  ];
  const shuffledCats = fisherYatesShuffle(otherCats);
  const queue = [...marquee];
  for (const cat of shuffledCats) {
    queue.push(...fisherYatesShuffle(players.filter((p) => p.category === cat).map((p) => p.id)));
  }
  return queue;
}

export function getFlagUrl(flagCode) {
  if (!flagCode || flagCode === 'WI') return null; // WI uses custom emblem SVG
  const iso = flagCode.toLowerCase();
  return `https://flagcdn.com/w40/${iso}.png`;
}

export function groupPlayersByRole(players = []) {
  const groups = {
    Batters: [],
    Wicketkeepers: [],
    'All-Rounders': [],
    Bowlers: []
  };
  for (const p of players) {
    if (!p) continue;
    if (p.role === 'Batter') groups.Batters.push(p);
    else if (p.role === 'Wicketkeeper') groups.Wicketkeepers.push(p);
    else if (p.role === 'All-Rounder') groups['All-Rounders'].push(p);
    else groups.Bowlers.push(p);
  }
  return groups;
}

export function generateCommentary(event, data = {}) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  switch (event) {
    case 'new_player':
      return pick([
        `Next up under the hammer: ${data.name}! Base price ${formatCurrency(data.basePrice)}. Who will open the bidding?`,
        `The arena falls silent as ${data.name} enters the stage! Opening bid set at ${formatCurrency(data.basePrice)}.`,
        `Big moment! ${data.category} star ${data.name} (${data.country}) is on the block at ${formatCurrency(data.basePrice)}!`
      ]);
    case 'bid':
      if (data.amount >= 1500) {
        return pick([
          `Blockbuster bid! ${data.teamName} surges to ${formatCurrency(data.amount)} for ${data.playerName}!`,
          `The stadium erupts! ${data.teamShort} slams ${formatCurrency(data.amount)} on the board!`,
          `Incredible scenes! ${data.teamShort} refuses to blink — ${formatCurrency(data.amount)}!`
        ]);
      }
      if (data.war) {
        return pick([
          `${data.teamShort} fires back! Leading at ${formatCurrency(data.amount)} against ${data.prevShort}!`,
          `Bidding war intensifies! ${data.teamShort} raises the paddle to ${formatCurrency(data.amount)}!`,
          `No mercy! ${data.teamShort} counters ${data.prevShort} with ${formatCurrency(data.amount)}!`
        ]);
      }
      return pick([
        `${data.teamShort} enters the race at ${formatCurrency(data.amount)}!`,
        `Paddle up from ${data.teamName}! Current bid ${formatCurrency(data.amount)}.`,
        `${data.teamShort} signals ${formatCurrency(data.amount)} for ${data.playerName}.`
      ]);
    case 'tick_3':
      return `Going once... ${data.teamShort} at ${formatCurrency(data.amount)}...`;
    case 'tick_2':
      return `Going twice for ${data.playerName}... Any final paddle?`;
    case 'tick_1':
      return `Final call! Hammer about to fall at ${formatCurrency(data.amount)}!`;
    case 'sold':
      return pick([
        `SOLD! What a signing! ${data.playerName} joins ${data.teamName} for ${formatCurrency(data.amount)}!`,
        `Hammer down! ${data.teamShort} secures ${data.playerName} at ${formatCurrency(data.amount)}!`,
        `Deal done! ${data.playerName} heads to ${data.teamShort} for ${formatCurrency(data.amount)}!`
      ]);
    case 'unsold':
      return pick([
        `${data.playerName} goes unsold this round. Might return in the accelerated phase.`,
        `No takers for ${data.playerName} at ${formatCurrency(data.basePrice)}. Moving on.`,
        `Hammer rests quietly — ${data.playerName} remains unsold.`
      ]);
    case 'rtm_prompt':
      return `Right To Match alert! ${data.rtmTeamShort} can match ${data.winnerShort}'s bid of ${formatCurrency(data.amount)} for ${data.playerName}!`;
    case 'rtm_used':
      return `RTM exercised! ${data.rtmTeamName} steals ${data.playerName} back for ${formatCurrency(data.amount)}!`;
    case 'rtm_declined':
      return `${data.rtmTeamShort} declines RTM. ${data.playerName} stays with ${data.winnerShort}!`;
    case 'trade':
      return `Trade confirmed! ${data.summary}`;
    case 'surprise':
      return `Surprise wildcard! ${data.name} enters the auction stage!`;
    case 'host_ended':
      return 'Host has concluded the auction! Post-Auction Trade Center is now open.';
    default:
      return 'Welcome to the IPL Mega Auction 2027 Live Broadcast!';
  }
}

export function calculateTeamStrength(squadPlayers = [], overseasLimit = 8) {
  if (squadPlayers.length === 0) {
    return { overall: 0, batting: 0, bowling: 0, allRound: 0, keeping: 0, overseasBalance: 100 };
  }

  let batScore = 0;
  let bowlScore = 0;
  let arCount = 0;
  let wkCount = 0;
  let osCount = 0;

  for (const p of squadPlayers) {
    const rating = p.rating || 78;
    if (p.role === 'Batter') batScore += rating;
    if (p.role === 'Wicketkeeper') {
      batScore += rating * 0.9;
      wkCount += 1;
    }
    if (p.role === 'All-Rounder') {
      batScore += rating * 0.6;
      bowlScore += rating * 0.6;
      arCount += 1;
    }
    if (p.role === 'Fast Bowler' || p.role === 'Spin Bowler') {
      bowlScore += rating;
    }
    if (p.isOverseas) osCount += 1;
  }

  const batting = Math.min(100, Math.round((batScore / 520) * 100));
  const bowling = Math.min(100, Math.round((bowlScore / 440) * 100));
  const allRound = Math.min(100, Math.round((arCount / 3.5) * 100));
  const keeping = Math.min(100, wkCount >= 2 ? 100 : wkCount === 1 ? 82 : 18);
  const overseasBalance = osCount <= overseasLimit ? Math.min(100, 70 + Math.round((osCount / Math.max(1, overseasLimit)) * 30)) : 40;
  const overall = Math.round(batting * 0.34 + bowling * 0.34 + allRound * 0.14 + keeping * 0.1 + overseasBalance * 0.08);

  return { overall, batting, bowling, allRound, keeping, overseasBalance };
}
