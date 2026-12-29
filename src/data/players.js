// Real-auction-scale database: 72 iconic Indian & Overseas IPL players across all 8 categories.
// Monetary basePrice is stored in LAKHS (100 Lakhs = ₹1 Crore).
// Real player portraits are fetched live from the Wikipedia REST API (keyless, CORS-enabled) using `wikiTitle` and cached locally!

export const PLAYER_CATEGORIES = [
  'All',
  'Marquee Players',
  'Batters',
  'All-Rounders',
  'Wicketkeepers',
  'Fast Bowlers',
  'Spin Bowlers',
  'Overseas Players',
  'Uncapped Players'
];

export const PLAYERS = [
  // --- MARQUEE PLAYERS (10) ---
  {
    id: 'p1', name: 'Virat Kohli', wikiTitle: 'Virat Kohli', country: 'India', isOverseas: false, age: 37,
    role: 'Batter', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'RCB', matches: 252, runs: 8004, strikeRate: 131.97, average: 38.67, wickets: 4, economy: 8.8,
    basePrice: 200, rating: 96, jersey: 18, initials: 'VK', flag: 'IN'
  },
  {
    id: 'p2', name: 'Jasprit Bumrah', wikiTitle: 'Jasprit Bumrah', country: 'India', isOverseas: false, age: 32,
    role: 'Fast Bowler', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'MI', matches: 133, runs: 69, strikeRate: 70.4, average: 11.5, wickets: 165, economy: 7.3,
    basePrice: 200, rating: 97, jersey: 93, initials: 'JB', flag: 'IN'
  },
  {
    id: 'p3', name: 'Rohit Sharma', wikiTitle: 'Rohit Sharma', country: 'India', isOverseas: false, age: 39,
    role: 'Batter', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 257, runs: 6628, strikeRate: 131.14, average: 29.72, wickets: 15, economy: 8.02,
    basePrice: 200, rating: 93, jersey: 45, initials: 'RS', flag: 'IN'
  },
  {
    id: 'p4', name: 'MS Dhoni', wikiTitle: 'MS Dhoni', country: 'India', isOverseas: false, age: 44,
    role: 'Wicketkeeper', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'CSK', matches: 264, runs: 5243, strikeRate: 137.54, average: 39.13, wickets: 0, economy: 0,
    basePrice: 200, rating: 94, jersey: 7, initials: 'MD', flag: 'IN'
  },
  {
    id: 'p5', name: 'Rishabh Pant', wikiTitle: 'Rishabh Pant', country: 'India', isOverseas: false, age: 29,
    role: 'Wicketkeeper', category: 'Marquee Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'LSG', matches: 111, runs: 3284, strikeRate: 148.93, average: 35.31, wickets: 0, economy: 0,
    basePrice: 200, rating: 92, jersey: 17, initials: 'RP', flag: 'IN'
  },
  {
    id: 'p6', name: 'Hardik Pandya', wikiTitle: 'Hardik Pandya', country: 'India', isOverseas: false, age: 32,
    role: 'All-Rounder', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'MI', matches: 137, runs: 2525, strikeRate: 145.6, average: 28.69, wickets: 64, economy: 9.06,
    basePrice: 200, rating: 92, jersey: 33, initials: 'HP', flag: 'IN'
  },
  {
    id: 'p7', name: 'Pat Cummins', wikiTitle: 'Pat Cummins', country: 'Australia', isOverseas: true, age: 33,
    role: 'Fast Bowler', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'SRH', matches: 58, runs: 515, strikeRate: 150.1, average: 19.07, wickets: 63, economy: 8.68,
    basePrice: 200, rating: 93, jersey: 30, initials: 'PC', flag: 'AU'
  },
  {
    id: 'p8', name: 'Rashid Khan', wikiTitle: 'Rashid Khan (cricketer)', country: 'Afghanistan', isOverseas: true, age: 27,
    role: 'Spin Bowler', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'GT', matches: 121, runs: 545, strikeRate: 161.7, average: 15.1, wickets: 149, economy: 6.82,
    basePrice: 200, rating: 95, jersey: 19, initials: 'RK', flag: 'AF'
  },
  {
    id: 'p49', name: 'Suryakumar Yadav', wikiTitle: 'Suryakumar Yadav', country: 'India', isOverseas: false, age: 35,
    role: 'Batter', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 150, runs: 3594, strikeRate: 145.32, average: 32.09, wickets: 0, economy: 0,
    basePrice: 200, rating: 94, jersey: 63, initials: 'SY', flag: 'IN'
  },
  {
    id: 'p50', name: 'Jos Buttler', wikiTitle: 'Jos Buttler', country: 'England', isOverseas: true, age: 36,
    role: 'Wicketkeeper', category: 'Marquee Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'GT', matches: 107, runs: 3582, strikeRate: 147.53, average: 38.11, wickets: 0, economy: 0,
    basePrice: 200, rating: 92, jersey: 63, initials: 'JB', flag: 'GB'
  },

  // --- BATTERS (10) ---
  {
    id: 'p9', name: 'Shubman Gill', wikiTitle: 'Shubman Gill', country: 'India', isOverseas: false, age: 26,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'GT', matches: 103, runs: 3216, strikeRate: 135.7, average: 37.84, wickets: 0, economy: 0,
    basePrice: 200, rating: 91, jersey: 77, initials: 'SG', flag: 'IN'
  },
  {
    id: 'p10', name: 'Yashasvi Jaiswal', wikiTitle: 'Yashasvi Jaiswal', country: 'India', isOverseas: false, age: 24,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 53, runs: 1607, strikeRate: 150.61, average: 32.14, wickets: 0, economy: 0,
    basePrice: 150, rating: 90, jersey: 64, initials: 'YJ', flag: 'IN'
  },
  {
    id: 'p11', name: 'Shreyas Iyer', wikiTitle: 'Shreyas Iyer', country: 'India', isOverseas: false, age: 32,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'PBKS', matches: 115, runs: 3127, strikeRate: 127.48, average: 32.24, wickets: 0, economy: 0,
    basePrice: 200, rating: 88, jersey: 41, initials: 'SI', flag: 'IN'
  },
  {
    id: 'p12', name: 'Ruturaj Gaikwad', wikiTitle: 'Ruturaj Gaikwad', country: 'India', isOverseas: false, age: 29,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'CSK', matches: 66, runs: 2380, strikeRate: 136.86, average: 41.75, wickets: 0, economy: 0,
    basePrice: 200, rating: 89, jersey: 31, initials: 'RG', flag: 'IN'
  },
  {
    id: 'p13', name: 'Rinku Singh', wikiTitle: 'Rinku Singh (cricketer)', country: 'India', isOverseas: false, age: 28,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 45, runs: 893, strikeRate: 143.34, average: 30.79, wickets: 0, economy: 0,
    basePrice: 150, rating: 86, jersey: 35, initials: 'RiS', flag: 'IN'
  },
  {
    id: 'p14', name: 'Tilak Varma', wikiTitle: 'Tilak Varma', country: 'India', isOverseas: false, age: 23,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 38, runs: 1156, strikeRate: 146.3, average: 39.86, wickets: 0, economy: 0,
    basePrice: 100, rating: 86, jersey: 9, initials: 'TV', flag: 'IN'
  },
  {
    id: 'p51', name: 'Rajat Patidar', wikiTitle: 'Rajat Patidar', country: 'India', isOverseas: false, age: 32,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'RCB', matches: 27, runs: 799, strikeRate: 158.85, average: 34.74, wickets: 0, economy: 0,
    basePrice: 100, rating: 85, jersey: 97, initials: 'RP', flag: 'IN'
  },
  {
    id: 'p52', name: 'Sai Sudharsan', wikiTitle: 'Sai Sudharsan', country: 'India', isOverseas: false, age: 24,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'GT', matches: 25, runs: 1034, strikeRate: 139.17, average: 47.0, wickets: 0, economy: 0,
    basePrice: 100, rating: 85, jersey: 23, initials: 'SS', flag: 'IN'
  },
  {
    id: 'p53', name: 'Ajinkya Rahane', wikiTitle: 'Ajinkya Rahane', country: 'India', isOverseas: false, age: 38,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'KKR', matches: 185, runs: 4642, strikeRate: 123.42, average: 30.14, wickets: 1, economy: 5.0,
    basePrice: 100, rating: 82, jersey: 27, initials: 'AR', flag: 'IN'
  },
  {
    id: 'p54', name: 'Devdutt Padikkal', wikiTitle: 'Devdutt Padikkal', country: 'India', isOverseas: false, age: 26,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'LSG', matches: 64, runs: 1559, strikeRate: 123.63, average: 25.15, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 37, initials: 'DP', flag: 'IN'
  },

  // --- ALL-ROUNDERS (10) ---
  {
    id: 'p15', name: 'Ravindra Jadeja', wikiTitle: 'Ravindra Jadeja', country: 'India', isOverseas: false, age: 37,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'CSK', matches: 240, runs: 2959, strikeRate: 129.72, average: 27.4, wickets: 160, economy: 7.62,
    basePrice: 200, rating: 91, jersey: 8, initials: 'RJ', flag: 'IN'
  },
  {
    id: 'p16', name: 'Sunil Narine', wikiTitle: 'Sunil Narine', country: 'West Indies', isOverseas: true, age: 37,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 177, runs: 1534, strikeRate: 165.84, average: 17.04, wickets: 180, economy: 6.73,
    basePrice: 200, rating: 93, jersey: 74, initials: 'SN', flag: 'WI'
  },
  {
    id: 'p17', name: 'Andre Russell', wikiTitle: 'Andre Russell', country: 'West Indies', isOverseas: true, age: 37,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'KKR', matches: 127, runs: 2484, strikeRate: 174.93, average: 29.22, wickets: 115, economy: 9.3,
    basePrice: 200, rating: 91, jersey: 12, initials: 'AR', flag: 'WI'
  },
  {
    id: 'p18', name: 'Axar Patel', wikiTitle: 'Axar Patel', country: 'India', isOverseas: false, age: 32,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'DC', matches: 150, runs: 1653, strikeRate: 130.88, average: 21.47, wickets: 123, economy: 7.28,
    basePrice: 150, rating: 89, jersey: 20, initials: 'AP', flag: 'IN'
  },
  {
    id: 'p19', name: 'Glenn Maxwell', wikiTitle: 'Glenn Maxwell', country: 'Australia', isOverseas: true, age: 38,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'PBKS', matches: 134, runs: 2771, strikeRate: 156.73, average: 24.74, wickets: 37, economy: 8.28,
    basePrice: 150, rating: 87, jersey: 32, initials: 'GM', flag: 'AU'
  },
  {
    id: 'p20', name: 'Sam Curran', wikiTitle: 'Sam Curran', country: 'England', isOverseas: true, age: 28,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'CSK', matches: 59, runs: 883, strikeRate: 136.48, average: 25.23, wickets: 58, economy: 9.64,
    basePrice: 150, rating: 86, jersey: 58, initials: 'SC', flag: 'GB'
  },
  {
    id: 'p21', name: 'Shivam Dube', wikiTitle: 'Shivam Dube', country: 'India', isOverseas: false, age: 32,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'CSK', matches: 65, runs: 1502, strikeRate: 146.68, average: 30.04, wickets: 5, economy: 9.8,
    basePrice: 150, rating: 85, jersey: 25, initials: 'SD', flag: 'IN'
  },
  {
    id: 'p55', name: 'Venkatesh Iyer', wikiTitle: 'Venkatesh Iyer', country: 'India', isOverseas: false, age: 31,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'KKR', matches: 50, runs: 1326, strikeRate: 137.13, average: 31.57, wickets: 3, economy: 10.2,
    basePrice: 150, rating: 85, jersey: 25, initials: 'VI', flag: 'IN'
  },
  {
    id: 'p56', name: 'Marcus Stoinis', wikiTitle: 'Marcus Stoinis', country: 'Australia', isOverseas: true, age: 37,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'PBKS', matches: 96, runs: 1866, strikeRate: 142.01, average: 28.27, wickets: 43, economy: 9.5,
    basePrice: 150, rating: 86, jersey: 17, initials: 'MS', flag: 'AU'
  },
  {
    id: 'p57', name: 'Washington Sundar', wikiTitle: 'Washington Sundar', country: 'India', isOverseas: false, age: 27,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'GT', matches: 60, runs: 378, strikeRate: 116.3, average: 14.0, wickets: 37, economy: 7.54,
    basePrice: 100, rating: 83, jersey: 5, initials: 'WS', flag: 'IN'
  },

  // --- WICKETKEEPERS (8) ---
  {
    id: 'p22', name: 'KL Rahul', wikiTitle: 'KL Rahul', country: 'India', isOverseas: false, age: 35,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'DC', matches: 132, runs: 4683, strikeRate: 134.61, average: 45.47, wickets: 0, economy: 0,
    basePrice: 200, rating: 90, jersey: 1, initials: 'KL', flag: 'IN'
  },
  {
    id: 'p23', name: 'Sanju Samson', wikiTitle: 'Sanju Samson', country: 'India', isOverseas: false, age: 31,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'RR', matches: 168, runs: 4419, strikeRate: 138.96, average: 30.69, wickets: 0, economy: 0,
    basePrice: 200, rating: 89, jersey: 11, initials: 'SS', flag: 'IN'
  },
  {
    id: 'p24', name: 'Nicholas Pooran', wikiTitle: 'Nicholas Pooran', country: 'West Indies', isOverseas: true, age: 30,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'LSG', matches: 76, runs: 1769, strikeRate: 162.29, average: 32.16, wickets: 0, economy: 0,
    basePrice: 200, rating: 90, jersey: 29, initials: 'NP', flag: 'WI'
  },
  {
    id: 'p25', name: 'Ishan Kishan', wikiTitle: 'Ishan Kishan', country: 'India', isOverseas: false, age: 28,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'SRH', matches: 105, runs: 2644, strikeRate: 135.87, average: 28.43, wickets: 0, economy: 0,
    basePrice: 150, rating: 85, jersey: 32, initials: 'IK', flag: 'IN'
  },
  {
    id: 'p26', name: 'Quinton de Kock', wikiTitle: 'Quinton de Kock', country: 'South Africa', isOverseas: true, age: 34,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 107, runs: 3157, strikeRate: 134.23, average: 31.26, wickets: 0, economy: 0,
    basePrice: 150, rating: 87, jersey: 12, initials: 'QK', flag: 'ZA'
  },
  {
    id: 'p58', name: 'Jitesh Sharma', wikiTitle: 'Jitesh Sharma', country: 'India', isOverseas: false, age: 32,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'PBKS', matches: 40, runs: 730, strikeRate: 151.14, average: 22.81, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 99, initials: 'JS', flag: 'IN'
  },
  {
    id: 'p59', name: 'Dhruv Jurel', wikiTitle: 'Dhruv Jurel', country: 'India', isOverseas: false, age: 25,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'RR', matches: 27, runs: 347, strikeRate: 151.53, average: 23.13, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 21, initials: 'DJ', flag: 'IN'
  },
  {
    id: 'p60', name: 'Devon Conway', wikiTitle: 'Devon Conway', country: 'New Zealand', isOverseas: true, age: 34,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'CSK', matches: 23, runs: 924, strikeRate: 141.28, average: 48.63, wickets: 0, economy: 0,
    basePrice: 150, rating: 87, jersey: 88, initials: 'DC', flag: 'NZ'
  },

  // --- FAST BOWLERS (10) ---
  {
    id: 'p27', name: 'Mohammed Shami', wikiTitle: 'Mohammed Shami', country: 'India', isOverseas: false, age: 36,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'SRH', matches: 110, runs: 74, strikeRate: 93.7, average: 7.4, wickets: 127, economy: 8.44,
    basePrice: 200, rating: 89, jersey: 11, initials: 'MS', flag: 'IN'
  },
  {
    id: 'p28', name: 'Arshdeep Singh', wikiTitle: 'Arshdeep Singh (cricketer)', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'PBKS', matches: 65, runs: 29, strikeRate: 78.4, average: 7.2, wickets: 76, economy: 9.03,
    basePrice: 150, rating: 88, jersey: 2, initials: 'AS', flag: 'IN'
  },
  {
    id: 'p29', name: 'Mohammed Siraj', wikiTitle: 'Mohammed Siraj', country: 'India', isOverseas: false, age: 33,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'GT', matches: 93, runs: 109, strikeRate: 88.6, average: 10.9, wickets: 93, economy: 8.65,
    basePrice: 150, rating: 86, jersey: 73, initials: 'MS', flag: 'IN'
  },
  {
    id: 'p30', name: 'Trent Boult', wikiTitle: 'Trent Boult', country: 'New Zealand', isOverseas: true, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'MI', matches: 104, runs: 85, strikeRate: 104.9, average: 14.1, wickets: 121, economy: 8.29,
    basePrice: 200, rating: 90, jersey: 18, initials: 'TB', flag: 'NZ'
  },
  {
    id: 'p31', name: 'Kagiso Rabada', wikiTitle: 'Kagiso Rabada', country: 'South Africa', isOverseas: true, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'GT', matches: 80, runs: 206, strikeRate: 102.5, average: 11.4, wickets: 117, economy: 8.48,
    basePrice: 200, rating: 89, jersey: 25, initials: 'KR', flag: 'ZA'
  },
  {
    id: 'p32', name: 'Mitchell Starc', wikiTitle: 'Mitchell Starc', country: 'Australia', isOverseas: true, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast',
    previousTeam: 'DC', matches: 41, runs: 105, strikeRate: 101.0, average: 13.1, wickets: 51, economy: 8.2,
    basePrice: 200, rating: 90, jersey: 56, initials: 'MSt', flag: 'AU'
  },
  {
    id: 'p61', name: 'Josh Hazlewood', wikiTitle: 'Josh Hazlewood', country: 'Australia', isOverseas: true, age: 35,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'RCB', matches: 27, runs: 19, strikeRate: 63.3, average: 9.5, wickets: 35, economy: 8.06,
    basePrice: 200, rating: 88, jersey: 38, initials: 'JH', flag: 'AU'
  },
  {
    id: 'p62', name: 'Bhuvneshwar Kumar', wikiTitle: 'Bhuvneshwar Kumar', country: 'India', isOverseas: false, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'RCB', matches: 176, runs: 306, strikeRate: 96.8, average: 8.9, wickets: 181, economy: 7.56,
    basePrice: 150, rating: 87, jersey: 15, initials: 'BK', flag: 'IN'
  },
  {
    id: 'p63', name: 'Harshal Patel', wikiTitle: 'Harshal Patel', country: 'India', isOverseas: false, age: 36,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'SRH', matches: 106, runs: 256, strikeRate: 129.9, average: 11.1, wickets: 135, economy: 8.74,
    basePrice: 150, rating: 85, jersey: 9, initials: 'HP', flag: 'IN'
  },
  {
    id: 'p64', name: 'Deepak Chahar', wikiTitle: 'Deepak Chahar', country: 'India', isOverseas: false, age: 34,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'MI', matches: 81, runs: 80, strikeRate: 103.9, average: 11.4, wickets: 77, economy: 7.98,
    basePrice: 150, rating: 84, jersey: 90, initials: 'DC', flag: 'IN'
  },

  // --- SPIN BOWLERS (8) ---
  {
    id: 'p33', name: 'Yuzvendra Chahal', wikiTitle: 'Yuzvendra Chahal', country: 'India', isOverseas: false, age: 36,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'PBKS', matches: 160, runs: 37, strikeRate: 45.1, average: 4.6, wickets: 205, economy: 7.84,
    basePrice: 200, rating: 91, jersey: 3, initials: 'YC', flag: 'IN'
  },
  {
    id: 'p34', name: 'Kuldeep Yadav', wikiTitle: 'Kuldeep Yadav', country: 'India', isOverseas: false, age: 31,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm wrist-spin',
    previousTeam: 'DC', matches: 84, runs: 183, strikeRate: 92.4, average: 12.2, wickets: 87, economy: 8.13,
    basePrice: 150, rating: 89, jersey: 23, initials: 'KY', flag: 'IN'
  },
  {
    id: 'p35', name: 'Varun Chakravarthy', wikiTitle: 'Varun Chakravarthy', country: 'India', isOverseas: false, age: 34,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'KKR', matches: 71, runs: 25, strikeRate: 56.8, average: 6.2, wickets: 83, economy: 7.56,
    basePrice: 150, rating: 88, jersey: 29, initials: 'VC', flag: 'IN'
  },
  {
    id: 'p36', name: 'Ravi Bishnoi', wikiTitle: 'Ravi Bishnoi', country: 'India', isOverseas: false, age: 25,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'LSG', matches: 66, runs: 33, strikeRate: 76.7, average: 6.6, wickets: 63, economy: 7.79,
    basePrice: 100, rating: 85, jersey: 56, initials: 'RB', flag: 'IN'
  },
  {
    id: 'p37', name: 'Noor Ahmad', wikiTitle: 'Noor Ahmad', country: 'Afghanistan', isOverseas: true, age: 22,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm wrist-spin',
    previousTeam: 'CSK', matches: 23, runs: 14, strikeRate: 82.0, average: 7.0, wickets: 24, economy: 8.04,
    basePrice: 100, rating: 84, jersey: 15, initials: 'NA', flag: 'AF'
  },
  {
    id: 'p65', name: 'Ravichandran Ashwin', wikiTitle: 'Ravichandran Ashwin', country: 'India', isOverseas: false, age: 40,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'CSK', matches: 212, runs: 800, strikeRate: 118.1, average: 13.3, wickets: 180, economy: 7.12,
    basePrice: 150, rating: 86, jersey: 99, initials: 'RA', flag: 'IN'
  },
  {
    id: 'p66', name: 'Wanindu Hasaranga', wikiTitle: 'Wanindu Hasaranga', country: 'Sri Lanka', isOverseas: true, age: 29,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 26, runs: 72, strikeRate: 97.3, average: 6.5, wickets: 35, economy: 8.13,
    basePrice: 150, rating: 86, jersey: 49, initials: 'WH', flag: 'LK'
  },
  {
    id: 'p67', name: 'Rahul Chahar', wikiTitle: 'Rahul Chahar', country: 'India', isOverseas: false, age: 27,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'PBKS', matches: 78, runs: 121, strikeRate: 104.3, average: 9.3, wickets: 75, economy: 7.72,
    basePrice: 100, rating: 82, jersey: 28, initials: 'RC', flag: 'IN'
  },

  // --- OVERSEAS PLAYERS (8) ---
  {
    id: 'p38', name: 'Travis Head', wikiTitle: 'Travis Head', country: 'Australia', isOverseas: true, age: 32,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'SRH', matches: 25, runs: 772, strikeRate: 173.48, average: 36.76, wickets: 2, economy: 9.5,
    basePrice: 200, rating: 92, jersey: 62, initials: 'TH', flag: 'AU'
  },
  {
    id: 'p39', name: 'Heinrich Klaasen', wikiTitle: 'Heinrich Klaasen', country: 'South Africa', isOverseas: true, age: 34,
    role: 'Wicketkeeper', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'SRH', matches: 35, runs: 993, strikeRate: 168.31, average: 38.19, wickets: 0, economy: 0,
    basePrice: 200, rating: 92, jersey: 45, initials: 'HK', flag: 'ZA'
  },
  {
    id: 'p40', name: 'Matheesha Pathirana', wikiTitle: 'Matheesha Pathirana', country: 'Sri Lanka', isOverseas: true, age: 23,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'CSK', matches: 20, runs: 0, strikeRate: 0, average: 0, wickets: 34, economy: 7.88,
    basePrice: 150, rating: 88, jersey: 81, initials: 'MP', flag: 'LK'
  },
  {
    id: 'p41', name: 'Phil Salt', wikiTitle: 'Phil Salt', country: 'England', isOverseas: true, age: 30,
    role: 'Wicketkeeper', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'RCB', matches: 21, runs: 653, strikeRate: 175.54, average: 34.37, wickets: 0, economy: 0,
    basePrice: 150, rating: 87, jersey: 61, initials: 'PS', flag: 'GB'
  },
  {
    id: 'p42', name: 'David Miller', wikiTitle: 'David Miller (cricketer)', country: 'South Africa', isOverseas: true, age: 37,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'LSG', matches: 130, runs: 2924, strikeRate: 139.24, average: 36.1, wickets: 0, economy: 0,
    basePrice: 150, rating: 86, jersey: 10, initials: 'DM', flag: 'ZA'
  },
  {
    id: 'p43', name: 'Cameron Green', wikiTitle: 'Cameron Green (cricketer)', country: 'Australia', isOverseas: true, age: 27,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'RCB', matches: 29, runs: 707, strikeRate: 153.7, average: 41.59, wickets: 16, economy: 9.07,
    basePrice: 200, rating: 87, jersey: 42, initials: 'CG', flag: 'AU'
  },
  {
    id: 'p68', name: 'Liam Livingstone', wikiTitle: 'Liam Livingstone', country: 'England', isOverseas: true, age: 33,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'PBKS', matches: 39, runs: 939, strikeRate: 162.46, average: 28.45, wickets: 11, economy: 8.95,
    basePrice: 150, rating: 86, jersey: 23, initials: 'LL', flag: 'GB'
  },
  {
    id: 'p69', name: 'Tristan Stubbs', wikiTitle: 'Tristan Stubbs', country: 'South Africa', isOverseas: true, age: 26,
    role: 'Wicketkeeper', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'DC', matches: 18, runs: 405, strikeRate: 180.8, average: 45.0, wickets: 3, economy: 8.0,
    basePrice: 100, rating: 85, jersey: 30, initials: 'TS', flag: 'ZA'
  },

  // --- UNCAPPED PLAYERS (8) ---
  {
    id: 'p44', name: 'Mayank Yadav', wikiTitle: 'Mayank Yadav', country: 'India', isOverseas: false, age: 24,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'LSG', matches: 4, runs: 0, strikeRate: 0, average: 0, wickets: 7, economy: 6.99,
    basePrice: 30, rating: 82, jersey: 48, initials: 'MY', flag: 'IN'
  },
  {
    id: 'p45', name: 'Abhishek Sharma', wikiTitle: 'Abhishek Sharma (cricketer, born 2000)', country: 'India', isOverseas: false, age: 25,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'SRH', matches: 63, runs: 1377, strikeRate: 155.24, average: 25.5, wickets: 11, economy: 8.6,
    basePrice: 50, rating: 86, jersey: 4, initials: 'AbS', flag: 'IN'
  },
  {
    id: 'p46', name: 'Shashank Singh', wikiTitle: 'Shashank Singh', country: 'India', isOverseas: false, age: 34,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'PBKS', matches: 24, runs: 423, strikeRate: 160.2, average: 35.25, wickets: 1, economy: 10.0,
    basePrice: 30, rating: 80, jersey: 99, initials: 'ShS', flag: 'IN'
  },
  {
    id: 'p47', name: 'Nitish Kumar Reddy', wikiTitle: 'Nitish Kumar Reddy', country: 'India', isOverseas: false, age: 23,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'SRH', matches: 15, runs: 303, strikeRate: 142.92, average: 33.67, wickets: 3, economy: 11.6,
    basePrice: 40, rating: 83, jersey: 27, initials: 'NR', flag: 'IN'
  },
  {
    id: 'p48', name: 'Nehal Wadhera', wikiTitle: 'Nehal Wadhera', country: 'India', isOverseas: false, age: 25,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'MI', matches: 20, runs: 350, strikeRate: 140.0, average: 23.33, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 19, initials: 'NW', flag: 'IN'
  },
  {
    id: 'p70', name: 'Harshit Rana', wikiTitle: 'Harshit Rana', country: 'India', isOverseas: false, age: 24,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'KKR', matches: 21, runs: 2, strikeRate: 50.0, average: 2.0, wickets: 25, economy: 9.05,
    basePrice: 40, rating: 81, jersey: 22, initials: 'HR', flag: 'IN'
  },
  {
    id: 'p71', name: 'Ashutosh Sharma', wikiTitle: 'Ashutosh Sharma (cricketer)', country: 'India', isOverseas: false, age: 27,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'PBKS', matches: 11, runs: 189, strikeRate: 167.26, average: 27.0, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 12, initials: 'ASh', flag: 'IN'
  },
  {
    id: 'p72', name: 'Prabhsimran Singh', wikiTitle: 'Prabhsimran Singh', country: 'India', isOverseas: false, age: 26,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'PBKS', matches: 34, runs: 756, strikeRate: 146.23, average: 22.24, wickets: 0, economy: 0,
    basePrice: 40, rating: 80, jersey: 84, initials: 'PS', flag: 'IN'
  },

  // --- ADDITIONAL REAL AUCTION POOL (28 MORE = 100 TOTAL) ---
  {
    id: 'p73', name: 'Faf du Plessis', wikiTitle: 'Faf du Plessis', country: 'South Africa', isOverseas: true, age: 41,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RCB', matches: 145, runs: 4571, strikeRate: 136.37, average: 35.99, wickets: 0, economy: 0,
    basePrice: 200, rating: 88, jersey: 13, initials: 'FP', flag: 'ZA'
  },
  {
    id: 'p74', name: 'Nitish Rana', wikiTitle: 'Nitish Rana', country: 'India', isOverseas: false, age: 32,
    role: 'Batter', category: 'Batters', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 107, runs: 2636, strikeRate: 135.04, average: 28.65, wickets: 10, economy: 8.12,
    basePrice: 150, rating: 83, jersey: 27, initials: 'NR', flag: 'IN'
  },
  {
    id: 'p75', name: 'Rahul Tripathi', wikiTitle: 'Rahul Tripathi', country: 'India', isOverseas: false, age: 35,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'SRH', matches: 95, runs: 2236, strikeRate: 139.31, average: 26.94, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 52, initials: 'RT', flag: 'IN'
  },
  {
    id: 'p76', name: 'Shimron Hetmyer', wikiTitle: 'Shimron Hetmyer', country: 'West Indies', isOverseas: true, age: 29,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'RR', matches: 72, runs: 1243, strikeRate: 153.08, average: 31.87, wickets: 0, economy: 0,
    basePrice: 150, rating: 85, jersey: 189, initials: 'SH', flag: 'WI'
  },
  {
    id: 'p77', name: 'Rachin Ravindra', wikiTitle: 'Rachin Ravindra', country: 'New Zealand', isOverseas: true, age: 26,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'CSK', matches: 10, runs: 222, strikeRate: 160.87, average: 22.2, wickets: 0, economy: 0,
    basePrice: 150, rating: 84, jersey: 8, initials: 'RR', flag: 'NZ'
  },
  {
    id: 'p78', name: 'Krunal Pandya', wikiTitle: 'Krunal Pandya', country: 'India', isOverseas: false, age: 35,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'LSG', matches: 127, runs: 1647, strikeRate: 132.82, average: 22.56, wickets: 76, economy: 7.26,
    basePrice: 150, rating: 84, jersey: 24, initials: 'KP', flag: 'IN'
  },
  {
    id: 'p79', name: 'Riyan Parag', wikiTitle: 'Riyan Parag', country: 'India', isOverseas: false, age: 24,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 70, runs: 1173, strikeRate: 135.14, average: 24.44, wickets: 4, economy: 9.75,
    basePrice: 150, rating: 85, jersey: 5, initials: 'RP', flag: 'IN'
  },
  {
    id: 'p80', name: 'Daryl Mitchell', wikiTitle: 'Daryl Mitchell (cricketer)', country: 'New Zealand', isOverseas: true, age: 35,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'CSK', matches: 15, runs: 351, strikeRate: 140.4, average: 27.0, wickets: 1, economy: 9.0,
    basePrice: 150, rating: 84, jersey: 75, initials: 'DM', flag: 'NZ'
  },
  {
    id: 'p81', name: 'Mitchell Marsh', wikiTitle: 'Mitchell Marsh', country: 'Australia', isOverseas: true, age: 34,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'DC', matches: 42, runs: 665, strikeRate: 135.16, average: 19.56, wickets: 37, economy: 8.52,
    basePrice: 200, rating: 85, jersey: 8, initials: 'MM', flag: 'AU'
  },
  {
    id: 'p82', name: 'Will Jacks', wikiTitle: 'Will Jacks', country: 'England', isOverseas: true, age: 27,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'RCB', matches: 8, runs: 230, strikeRate: 175.57, average: 32.86, wickets: 2, economy: 9.0,
    basePrice: 150, rating: 85, jersey: 22, initials: 'WJ', flag: 'GB'
  },
  {
    id: 'p83', name: 'Jonny Bairstow', wikiTitle: 'Jonny Bairstow', country: 'England', isOverseas: true, age: 36,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'PBKS', matches: 50, runs: 1589, strikeRate: 144.45, average: 34.54, wickets: 0, economy: 0,
    basePrice: 200, rating: 86, jersey: 51, initials: 'JB', flag: 'GB'
  },
  {
    id: 'p84', name: 'Rahmanullah Gurbaz', wikiTitle: 'Rahmanullah Gurbaz', country: 'Afghanistan', isOverseas: true, age: 24,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 14, runs: 289, strikeRate: 133.8, average: 20.64, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 21, initials: 'RG', flag: 'AF'
  },
  {
    id: 'p85', name: 'T Natarajan', wikiTitle: 'T. Natarajan', country: 'India', isOverseas: false, age: 35,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'SRH', matches: 61, runs: 3, strikeRate: 60.0, average: 3.0, wickets: 67, economy: 8.83,
    basePrice: 150, rating: 86, jersey: 44, initials: 'TN', flag: 'IN'
  },
  {
    id: 'p86', name: 'Avesh Khan', wikiTitle: 'Avesh Khan', country: 'India', isOverseas: false, age: 29,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'RR', matches: 63, runs: 48, strikeRate: 120.0, average: 8.0, wickets: 74, economy: 8.92,
    basePrice: 150, rating: 84, jersey: 6, initials: 'AK', flag: 'IN'
  },
  {
    id: 'p87', name: 'Khaleel Ahmed', wikiTitle: 'Khaleel Ahmed', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'DC', matches: 57, runs: 2, strikeRate: 40.0, average: 1.0, wickets: 74, economy: 8.86,
    basePrice: 100, rating: 84, jersey: 71, initials: 'KA', flag: 'IN'
  },
  {
    id: 'p88', name: 'Mukesh Kumar', wikiTitle: 'Mukesh Kumar (cricketer)', country: 'India', isOverseas: false, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'DC', matches: 20, runs: 10, strikeRate: 100.0, average: 5.0, wickets: 24, economy: 10.4,
    basePrice: 100, rating: 82, jersey: 49, initials: 'MK', flag: 'IN'
  },
  {
    id: 'p89', name: 'Prasidh Krishna', wikiTitle: 'Prasidh Krishna', country: 'India', isOverseas: false, age: 30,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'RR', matches: 51, runs: 9, strikeRate: 56.2, average: 4.5, wickets: 49, economy: 8.92,
    basePrice: 150, rating: 85, jersey: 24, initials: 'PK', flag: 'IN'
  },
  {
    id: 'p90', name: 'Jofra Archer', wikiTitle: 'Jofra Archer', country: 'England', isOverseas: true, age: 31,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'MI', matches: 40, runs: 199, strikeRate: 155.4, average: 16.58, wickets: 48, economy: 7.43,
    basePrice: 200, rating: 89, jersey: 22, initials: 'JA', flag: 'GB'
  },
  {
    id: 'p91', name: 'Lockie Ferguson', wikiTitle: 'Lockie Ferguson', country: 'New Zealand', isOverseas: true, age: 35,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'RCB', matches: 45, runs: 72, strikeRate: 138.4, average: 14.4, wickets: 46, economy: 8.96,
    basePrice: 150, rating: 85, jersey: 69, initials: 'LF', flag: 'NZ'
  },
  {
    id: 'p92', name: 'Anrich Nortje', wikiTitle: 'Anrich Nortje', country: 'South Africa', isOverseas: true, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'DC', matches: 46, runs: 49, strikeRate: 98.0, average: 9.8, wickets: 60, economy: 8.96,
    basePrice: 150, rating: 86, jersey: 20, initials: 'AN', flag: 'ZA'
  },
  {
    id: 'p93', name: 'Maheesh Theekshana', wikiTitle: 'Maheesh Theekshana', country: 'Sri Lanka', isOverseas: true, age: 26,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'CSK', matches: 27, runs: 7, strikeRate: 77.7, average: 7.0, wickets: 25, economy: 7.66,
    basePrice: 150, rating: 84, jersey: 61, initials: 'MT', flag: 'LK'
  },
  {
    id: 'p94', name: 'Adam Zampa', wikiTitle: 'Adam Zampa', country: 'Australia', isOverseas: true, age: 34,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 20, runs: 15, strikeRate: 75.0, average: 5.0, wickets: 29, economy: 7.98,
    basePrice: 150, rating: 86, jersey: 88, initials: 'AZ', flag: 'AU'
  },
  {
    id: 'p95', name: 'Sai Kishore', wikiTitle: 'Sai Kishore', country: 'India', isOverseas: false, age: 29,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'GT', matches: 10, runs: 13, strikeRate: 130.0, average: 13.0, wickets: 13, economy: 8.35,
    basePrice: 50, rating: 81, jersey: 96, initials: 'SK', flag: 'IN'
  },
  {
    id: 'p96', name: 'Suyash Sharma', wikiTitle: 'Suyash Sharma', country: 'India', isOverseas: false, age: 23,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'KKR', matches: 13, runs: 0, strikeRate: 0, average: 0, wickets: 10, economy: 8.65,
    basePrice: 30, rating: 79, jersey: 30, initials: 'SS', flag: 'IN'
  },
  {
    id: 'p97', name: 'Yash Dayal', wikiTitle: 'Yash Dayal', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'RCB', matches: 28, runs: 0, strikeRate: 0, average: 0, wickets: 28, economy: 9.53,
    basePrice: 40, rating: 82, jersey: 13, initials: 'YD', flag: 'IN'
  },
  {
    id: 'p98', name: 'Angkrish Raghuvanshi', wikiTitle: 'Angkrish Raghuvanshi', country: 'India', isOverseas: false, age: 21,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 10, runs: 163, strikeRate: 155.24, average: 23.29, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 18, initials: 'AR', flag: 'IN'
  },
  {
    id: 'p99', name: 'Naman Dhir', wikiTitle: 'Naman Dhir', country: 'India', isOverseas: false, age: 26,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 7, runs: 140, strikeRate: 177.22, average: 23.33, wickets: 0, economy: 0,
    basePrice: 30, rating: 80, jersey: 19, initials: 'ND', flag: 'IN'
  },
  {
    id: 'p100', name: 'Akash Madhwal', wikiTitle: 'Akash Madhwal', country: 'India', isOverseas: false, age: 32,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'MI', matches: 13, runs: 4, strikeRate: 80.0, average: 4.0, wickets: 19, economy: 9.48,
    basePrice: 30, rating: 80, jersey: 5, initials: 'AM', flag: 'IN'
  },

  // --- REAL MEGA AUCTION FULL POOL (150 MORE = 250 TOTAL PLAYERS) ---
  {
    id: 'p101', name: 'Kane Williamson', wikiTitle: 'Kane Williamson', country: 'New Zealand', isOverseas: true, age: 35,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'GT', matches: 79, runs: 2128, strikeRate: 125.6, average: 35.47, wickets: 0, economy: 0,
    basePrice: 200, rating: 86, jersey: 22, initials: 'KW', flag: 'NZ'
  },
  {
    id: 'p102', name: 'David Warner', wikiTitle: 'David Warner (cricketer)', country: 'Australia', isOverseas: true, age: 39,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'DC', matches: 184, runs: 6565, strikeRate: 139.77, average: 40.52, wickets: 0, economy: 0,
    basePrice: 200, rating: 87, jersey: 31, initials: 'DW', flag: 'AU'
  },
  {
    id: 'p103', name: 'Jake Fraser-McGurk', wikiTitle: 'Jake Fraser-McGurk', country: 'Australia', isOverseas: true, age: 24,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'DC', matches: 9, runs: 330, strikeRate: 234.04, average: 36.67, wickets: 0, economy: 0,
    basePrice: 200, rating: 85, jersey: 23, initials: 'JF', flag: 'AU'
  },
  {
    id: 'p104', name: 'Aiden Markram', wikiTitle: 'Aiden Markram', country: 'South Africa', isOverseas: true, age: 31,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'SRH', matches: 44, runs: 995, strikeRate: 129.7, average: 30.15, wickets: 2, economy: 8.5,
    basePrice: 150, rating: 84, jersey: 4, initials: 'AM', flag: 'ZA'
  },
  {
    id: 'p105', name: 'Rovman Powell', wikiTitle: 'Rovman Powell', country: 'West Indies', isOverseas: true, age: 33,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'RR', matches: 27, runs: 360, strikeRate: 147.5, average: 20.0, wickets: 1, economy: 10.0,
    basePrice: 150, rating: 82, jersey: 52, initials: 'RP', flag: 'WI'
  },
  {
    id: 'p106', name: 'Harry Brook', wikiTitle: 'Harry Brook', country: 'England', isOverseas: true, age: 27,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'DC', matches: 11, runs: 190, strikeRate: 123.4, average: 21.1, wickets: 0, economy: 0,
    basePrice: 200, rating: 84, jersey: 88, initials: 'HB', flag: 'GB'
  },
  {
    id: 'p107', name: 'Tim David', wikiTitle: 'Tim David', country: 'Australia', isOverseas: true, age: 30,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 38, runs: 659, strikeRate: 170.28, average: 29.95, wickets: 0, economy: 0,
    basePrice: 150, rating: 84, jersey: 15, initials: 'TD', flag: 'AU'
  },
  {
    id: 'p108', name: 'Dewald Brevis', wikiTitle: 'Dewald Brevis', country: 'South Africa', isOverseas: true, age: 23,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'MI', matches: 10, runs: 230, strikeRate: 133.7, average: 23.0, wickets: 1, economy: 11.0,
    basePrice: 75, rating: 80, jersey: 17, initials: 'DB', flag: 'ZA'
  },
  {
    id: 'p109', name: 'Finn Allen', wikiTitle: 'Finn Allen', country: 'New Zealand', isOverseas: true, age: 27,
    role: 'Wicketkeeper', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'RCB', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 16, initials: 'FA', flag: 'NZ'
  },
  {
    id: 'p110', name: 'Glenn Phillips', wikiTitle: 'Glenn Phillips (cricketer)', country: 'New Zealand', isOverseas: true, age: 29,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'SRH', matches: 8, runs: 65, strikeRate: 118.18, average: 9.29, wickets: 2, economy: 8.0,
    basePrice: 150, rating: 83, jersey: 23, initials: 'GP', flag: 'NZ'
  },
  {
    id: 'p111', name: 'Prithvi Shaw', wikiTitle: 'Prithvi Shaw', country: 'India', isOverseas: false, age: 26,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'DC', matches: 79, runs: 1892, strikeRate: 147.47, average: 23.95, wickets: 0, economy: 0,
    basePrice: 75, rating: 81, jersey: 100, initials: 'PS', flag: 'IN'
  },
  {
    id: 'p112', name: 'Mayank Agarwal', wikiTitle: 'Mayank Agarwal', country: 'India', isOverseas: false, age: 35,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'SRH', matches: 127, runs: 2661, strikeRate: 133.05, average: 22.74, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 16, initials: 'MA', flag: 'IN'
  },
  {
    id: 'p113', name: 'Manish Pandey', wikiTitle: 'Manish Pandey', country: 'India', isOverseas: false, age: 37,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'KKR', matches: 171, runs: 3850, strikeRate: 121.11, average: 29.17, wickets: 0, economy: 0,
    basePrice: 75, rating: 79, jersey: 9, initials: 'MP', flag: 'IN'
  },
  {
    id: 'p114', name: 'Karun Nair', wikiTitle: 'Karun Nair', country: 'India', isOverseas: false, age: 34,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'RR', matches: 76, runs: 1496, strikeRate: 127.75, average: 23.75, wickets: 0, economy: 0,
    basePrice: 50, rating: 78, jersey: 69, initials: 'KN', flag: 'IN'
  },
  {
    id: 'p115', name: 'Sarfaraz Khan', wikiTitle: 'Sarfaraz Khan', country: 'India', isOverseas: false, age: 28,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'DC', matches: 50, runs: 585, strikeRate: 130.58, average: 22.5, wickets: 0, economy: 0,
    basePrice: 75, rating: 79, jersey: 97, initials: 'SK', flag: 'IN'
  },
  {
    id: 'p116', name: 'Deepak Hooda', wikiTitle: 'Deepak Hooda', country: 'India', isOverseas: false, age: 31,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'LSG', matches: 118, runs: 1465, strikeRate: 129.53, average: 18.31, wickets: 10, economy: 8.45,
    basePrice: 75, rating: 80, jersey: 57, initials: 'DH', flag: 'IN'
  },
  {
    id: 'p117', name: 'Vijay Shankar', wikiTitle: 'Vijay Shankar', country: 'India', isOverseas: false, age: 35,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'GT', matches: 72, runs: 1115, strikeRate: 129.65, average: 25.34, wickets: 9, economy: 8.62,
    basePrice: 50, rating: 78, jersey: 59, initials: 'VS', flag: 'IN'
  },
  {
    id: 'p118', name: 'Shardul Thakur', wikiTitle: 'Shardul Thakur', country: 'India', isOverseas: false, age: 34,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'CSK', matches: 95, runs: 307, strikeRate: 138.91, average: 12.28, wickets: 94, economy: 9.23,
    basePrice: 150, rating: 83, jersey: 54, initials: 'ST', flag: 'IN'
  },
  {
    id: 'p119', name: 'Rahul Tewatia', wikiTitle: 'Rahul Tewatia', country: 'India', isOverseas: false, age: 33,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'GT', matches: 93, runs: 1013, strikeRate: 134.89, average: 27.38, wickets: 32, economy: 7.71,
    basePrice: 100, rating: 83, jersey: 9, initials: 'RT', flag: 'IN'
  },
  {
    id: 'p120', name: 'Shahbaz Ahmed', wikiTitle: 'Shahbaz Ahmed (cricketer)', country: 'India', isOverseas: false, age: 31,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'SRH', matches: 55, runs: 536, strikeRate: 123.5, average: 19.14, wickets: 21, economy: 9.0,
    basePrice: 100, rating: 81, jersey: 21, initials: 'SA', flag: 'IN'
  },
  {
    id: 'p121', name: 'Moeen Ali', wikiTitle: 'Moeen Ali', country: 'England', isOverseas: true, age: 39,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'CSK', matches: 67, runs: 1162, strikeRate: 141.53, average: 22.35, wickets: 35, economy: 7.06,
    basePrice: 150, rating: 84, jersey: 18, initials: 'MA', flag: 'GB'
  },
  {
    id: 'p122', name: 'Jason Holder', wikiTitle: 'Jason Holder', country: 'West Indies', isOverseas: true, age: 34,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'RR', matches: 46, runs: 259, strikeRate: 121.03, average: 12.95, wickets: 53, economy: 8.76,
    basePrice: 150, rating: 82, jersey: 98, initials: 'JH', flag: 'WI'
  },
  {
    id: 'p123', name: 'Romario Shepherd', wikiTitle: 'Romario Shepherd', country: 'West Indies', isOverseas: true, age: 31,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'MI', matches: 10, runs: 115, strikeRate: 182.54, average: 28.75, wickets: 4, economy: 10.7,
    basePrice: 100, rating: 81, jersey: 16, initials: 'RS', flag: 'WI'
  },
  {
    id: 'p124', name: 'Azmatullah Omarzai', wikiTitle: 'Azmatullah Omarzai', country: 'Afghanistan', isOverseas: true, age: 26,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'GT', matches: 7, runs: 42, strikeRate: 127.27, average: 10.5, wickets: 4, economy: 8.84,
    basePrice: 100, rating: 82, jersey: 9, initials: 'AO', flag: 'AF'
  },
  {
    id: 'p125', name: 'Mohammad Nabi', wikiTitle: 'Mohammad Nabi', country: 'Afghanistan', isOverseas: true, age: 41,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'MI', matches: 24, runs: 215, strikeRate: 145.27, average: 14.33, wickets: 15, economy: 7.39,
    basePrice: 100, rating: 81, jersey: 7, initials: 'MN', flag: 'AF'
  },
  {
    id: 'p126', name: 'Mitchell Santner', wikiTitle: 'Mitchell Santner', country: 'New Zealand', isOverseas: true, age: 34,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'CSK', matches: 18, runs: 70, strikeRate: 112.9, average: 17.5, wickets: 15, economy: 6.92,
    basePrice: 150, rating: 84, jersey: 74, initials: 'MS', flag: 'NZ'
  },
  {
    id: 'p127', name: 'Sikandar Raza', wikiTitle: 'Sikandar Raza', country: 'Zimbabwe', isOverseas: true, age: 40,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'PBKS', matches: 9, runs: 182, strikeRate: 133.82, average: 26.0, wickets: 3, economy: 9.75,
    basePrice: 100, rating: 82, jersey: 24, initials: 'SR', flag: 'ZW'
  },
  {
    id: 'p128', name: 'Marco Jansen', wikiTitle: 'Marco Jansen', country: 'South Africa', isOverseas: true, age: 26,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm fast',
    previousTeam: 'SRH', matches: 21, runs: 66, strikeRate: 111.86, average: 11.0, wickets: 20, economy: 9.53,
    basePrice: 150, rating: 84, jersey: 70, initials: 'MJ', flag: 'ZA'
  },
  {
    id: 'p129', name: 'Dinesh Karthik', wikiTitle: 'Dinesh Karthik', country: 'India', isOverseas: false, age: 41,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'RCB', matches: 257, runs: 4842, strikeRate: 135.36, average: 26.32, wickets: 0, economy: 0,
    basePrice: 150, rating: 84, jersey: 19, initials: 'DK', flag: 'IN'
  },
  {
    id: 'p130', name: 'Wriddhiman Saha', wikiTitle: 'Wriddhiman Saha', country: 'India', isOverseas: false, age: 41,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'GT', matches: 170, runs: 2934, strikeRate: 127.57, average: 24.25, wickets: 0, economy: 0,
    basePrice: 100, rating: 80, jersey: 6, initials: 'WS', flag: 'IN'
  },
  {
    id: 'p131', name: 'KS Bharat', wikiTitle: 'Srikar Bharat', country: 'India', isOverseas: false, age: 32,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 10, runs: 199, strikeRate: 122.09, average: 28.43, wickets: 0, economy: 0,
    basePrice: 50, rating: 77, jersey: 14, initials: 'KB', flag: 'IN'
  },
  {
    id: 'p132', name: 'Anuj Rawat', wikiTitle: 'Anuj Rawat', country: 'India', isOverseas: false, age: 26,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'RCB', matches: 24, runs: 318, strikeRate: 119.55, average: 19.88, wickets: 0, economy: 0,
    basePrice: 50, rating: 77, jersey: 55, initials: 'AR', flag: 'IN'
  },
  {
    id: 'p133', name: 'Josh Inglis', wikiTitle: 'Josh Inglis', country: 'Australia', isOverseas: true, age: 31,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 150, rating: 84, jersey: 48, initials: 'JI', flag: 'AU'
  },
  {
    id: 'p134', name: 'Alex Carey', wikiTitle: 'Alex Carey (cricketer)', country: 'Australia', isOverseas: true, age: 34,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'DC', matches: 3, runs: 32, strikeRate: 110.34, average: 16.0, wickets: 0, economy: 0,
    basePrice: 100, rating: 80, jersey: 5, initials: 'AC', flag: 'AU'
  },
  {
    id: 'p135', name: 'Shai Hope', wikiTitle: 'Shai Hope', country: 'West Indies', isOverseas: true, age: 32,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'DC', matches: 9, runs: 183, strikeRate: 150.0, average: 22.88, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 4, initials: 'SH', flag: 'WI'
  },
  {
    id: 'p136', name: 'Ryan Rickelton', wikiTitle: 'Ryan Rickelton', country: 'South Africa', isOverseas: true, age: 30,
    role: 'Wicketkeeper', category: 'Wicketkeepers', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 44, initials: 'RR', flag: 'ZA'
  },
  {
    id: 'p137', name: 'Umesh Yadav', wikiTitle: 'Umesh Yadav', country: 'India', isOverseas: false, age: 38,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'GT', matches: 148, runs: 127, strikeRate: 97.69, average: 9.77, wickets: 144, economy: 8.45,
    basePrice: 100, rating: 82, jersey: 19, initials: 'UY', flag: 'IN'
  },
  {
    id: 'p138', name: 'Ishant Sharma', wikiTitle: 'Ishant Sharma', country: 'India', isOverseas: false, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'DC', matches: 110, runs: 57, strikeRate: 86.36, average: 9.5, wickets: 92, economy: 8.25,
    basePrice: 75, rating: 81, jersey: 97, initials: 'IS', flag: 'IN'
  },
  {
    id: 'p139', name: 'Mohit Sharma', wikiTitle: 'Mohit Sharma', country: 'India', isOverseas: false, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'GT', matches: 112, runs: 124, strikeRate: 97.64, average: 11.27, wickets: 132, economy: 8.59,
    basePrice: 100, rating: 84, jersey: 6, initials: 'MS', flag: 'IN'
  },
  {
    id: 'p140', name: 'Sandeep Sharma', wikiTitle: 'Sandeep Sharma', country: 'India', isOverseas: false, age: 33,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'RR', matches: 127, runs: 54, strikeRate: 79.41, average: 9.0, wickets: 137, economy: 7.89,
    basePrice: 100, rating: 84, jersey: 57, initials: 'SS', flag: 'IN'
  },
  {
    id: 'p141', name: 'Jaydev Unadkat', wikiTitle: 'Jaydev Unadkat', country: 'India', isOverseas: false, age: 34,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'SRH', matches: 105, runs: 205, strikeRate: 117.82, average: 13.67, wickets: 99, economy: 8.95,
    basePrice: 100, rating: 81, jersey: 77, initials: 'JU', flag: 'IN'
  },
  {
    id: 'p142', name: 'Navdeep Saini', wikiTitle: 'Navdeep Saini', country: 'India', isOverseas: false, age: 33,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'RR', matches: 32, runs: 37, strikeRate: 94.87, average: 18.5, wickets: 23, economy: 8.69,
    basePrice: 75, rating: 79, jersey: 96, initials: 'NS', flag: 'IN'
  },
  {
    id: 'p143', name: 'Umran Malik', wikiTitle: 'Umran Malik', country: 'India', isOverseas: false, age: 26,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'SRH', matches: 26, runs: 23, strikeRate: 88.46, average: 7.67, wickets: 29, economy: 9.4,
    basePrice: 75, rating: 81, jersey: 24, initials: 'UM', flag: 'IN'
  },
  {
    id: 'p144', name: 'Tushar Deshpande', wikiTitle: 'Tushar Deshpande', country: 'India', isOverseas: false, age: 31,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'CSK', matches: 36, runs: 21, strikeRate: 150.0, average: 10.5, wickets: 42, economy: 9.65,
    basePrice: 100, rating: 83, jersey: 24, initials: 'TD', flag: 'IN'
  },
  {
    id: 'p145', name: 'Akash Deep', wikiTitle: 'Akash Deep', country: 'India', isOverseas: false, age: 29,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'RCB', matches: 8, runs: 19, strikeRate: 158.33, average: 9.5, wickets: 7, economy: 11.4,
    basePrice: 100, rating: 81, jersey: 14, initials: 'AD', flag: 'IN'
  },
  {
    id: 'p146', name: 'Mark Wood', wikiTitle: 'Mark Wood (cricketer)', country: 'England', isOverseas: true, age: 36,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'LSG', matches: 5, runs: 11, strikeRate: 137.5, average: 11.0, wickets: 11, economy: 8.67,
    basePrice: 150, rating: 86, jersey: 33, initials: 'MW', flag: 'GB'
  },
  {
    id: 'p147', name: 'Mustafizur Rahman', wikiTitle: 'Mustafizur Rahman', country: 'Bangladesh', isOverseas: true, age: 30,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'CSK', matches: 57, runs: 13, strikeRate: 68.42, average: 6.5, wickets: 61, economy: 8.14,
    basePrice: 150, rating: 85, jersey: 90, initials: 'MR', flag: 'BD'
  },
  {
    id: 'p148', name: 'Gerald Coetzee', wikiTitle: 'Gerald Coetzee', country: 'South Africa', isOverseas: true, age: 25,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'MI', matches: 10, runs: 14, strikeRate: 93.33, average: 4.67, wickets: 13, economy: 10.18,
    basePrice: 125, rating: 84, jersey: 62, initials: 'GC', flag: 'ZA'
  },
  {
    id: 'p149', name: 'Alzarri Joseph', wikiTitle: 'Alzarri Joseph', country: 'West Indies', isOverseas: true, age: 29,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'RCB', matches: 22, runs: 27, strikeRate: 84.38, average: 9.0, wickets: 21, economy: 9.55,
    basePrice: 150, rating: 82, jersey: 8, initials: 'AJ', flag: 'WI'
  },
  {
    id: 'p150', name: 'Fazalhaq Farooqi', wikiTitle: 'Fazalhaq Farooqi', country: 'Afghanistan', isOverseas: true, age: 25,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'SRH', matches: 7, runs: 3, strikeRate: 50.0, average: 3.0, wickets: 6, economy: 9.21,
    basePrice: 100, rating: 83, jersey: 5, initials: 'FF', flag: 'AF'
  },
  {
    id: 'p151', name: 'Naveen-ul-Haq', wikiTitle: 'Naveen-ul-Haq', country: 'Afghanistan', isOverseas: true, age: 27,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'LSG', matches: 18, runs: 9, strikeRate: 64.29, average: 3.0, wickets: 25, economy: 9.16,
    basePrice: 100, rating: 83, jersey: 78, initials: 'NH', flag: 'AF'
  },
  {
    id: 'p152', name: 'Nathan Ellis', wikiTitle: 'Nathan Ellis', country: 'Australia', isOverseas: true, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'PBKS', matches: 16, runs: 19, strikeRate: 95.0, average: 6.33, wickets: 18, economy: 8.58,
    basePrice: 125, rating: 83, jersey: 12, initials: 'NE', flag: 'AU'
  },
  {
    id: 'p153', name: 'Spencer Johnson', wikiTitle: 'Spencer Johnson (cricketer)', country: 'Australia', isOverseas: true, age: 30,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast',
    previousTeam: 'GT', matches: 5, runs: 6, strikeRate: 100.0, average: 6.0, wickets: 4, economy: 9.44,
    basePrice: 100, rating: 81, jersey: 41, initials: 'SJ', flag: 'AU'
  },
  {
    id: 'p154', name: 'Nuwan Thushara', wikiTitle: 'Nuwan Thushara', country: 'Sri Lanka', isOverseas: true, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'MI', matches: 7, runs: 2, strikeRate: 50.0, average: 2.0, wickets: 8, economy: 9.88,
    basePrice: 75, rating: 80, jersey: 53, initials: 'NT', flag: 'LK'
  },
  {
    id: 'p155', name: 'Dushmantha Chameera', wikiTitle: 'Dushmantha Chameera', country: 'Sri Lanka', isOverseas: true, age: 34,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'KKR', matches: 13, runs: 43, strikeRate: 153.57, average: 14.33, wickets: 9, economy: 9.21,
    basePrice: 75, rating: 79, jersey: 5, initials: 'DC', flag: 'LK'
  },
  {
    id: 'p156', name: 'Reece Topley', wikiTitle: 'Reece Topley', country: 'England', isOverseas: true, age: 32,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'RCB', matches: 5, runs: 3, strikeRate: 100.0, average: 3.0, wickets: 5, economy: 10.7,
    basePrice: 100, rating: 81, jersey: 38, initials: 'RT', flag: 'GB'
  },
  {
    id: 'p157', name: 'Piyush Chawla', wikiTitle: 'Piyush Chawla', country: 'India', isOverseas: false, age: 37,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'MI', matches: 192, runs: 624, strikeRate: 110.25, average: 11.77, wickets: 192, economy: 7.96,
    basePrice: 100, rating: 82, jersey: 11, initials: 'PC', flag: 'IN'
  },
  {
    id: 'p158', name: 'Amit Mishra', wikiTitle: 'Amit Mishra', country: 'India', isOverseas: false, age: 43,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'LSG', matches: 162, runs: 381, strikeRate: 88.6, average: 11.21, wickets: 174, economy: 7.38,
    basePrice: 50, rating: 79, jersey: 99, initials: 'AM', flag: 'IN'
  },
  {
    id: 'p159', name: 'Karn Sharma', wikiTitle: 'Karn Sharma', country: 'India', isOverseas: false, age: 39,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RCB', matches: 84, runs: 350, strikeRate: 114.75, average: 14.58, wickets: 76, economy: 8.43,
    basePrice: 50, rating: 79, jersey: 33, initials: 'KS', flag: 'IN'
  },
  {
    id: 'p160', name: 'Shreyas Gopal', wikiTitle: 'Shreyas Gopal', country: 'India', isOverseas: false, age: 33,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'MI', matches: 52, runs: 180, strikeRate: 105.88, average: 12.86, wickets: 52, economy: 8.16,
    basePrice: 50, rating: 79, jersey: 19, initials: 'SG', flag: 'IN'
  },
  {
    id: 'p161', name: 'Mayank Markande', wikiTitle: 'Mayank Markande', country: 'India', isOverseas: false, age: 28,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'SRH', matches: 37, runs: 47, strikeRate: 97.92, average: 9.4, wickets: 37, economy: 8.95,
    basePrice: 50, rating: 79, jersey: 11, initials: 'MM', flag: 'IN'
  },
  {
    id: 'p162', name: 'Adil Rashid', wikiTitle: 'Adil Rashid', country: 'England', isOverseas: true, age: 38,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'SRH', matches: 3, runs: 22, strikeRate: 110.0, average: 11.0, wickets: 2, economy: 9.3,
    basePrice: 150, rating: 85, jersey: 95, initials: 'AR', flag: 'GB'
  },
  {
    id: 'p163', name: 'Mujeeb Ur Rahman', wikiTitle: 'Mujeeb Ur Rahman', country: 'Afghanistan', isOverseas: true, age: 25,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 19, runs: 11, strikeRate: 68.75, average: 3.67, wickets: 19, economy: 8.18,
    basePrice: 100, rating: 82, jersey: 88, initials: 'MR', flag: 'AF'
  },
  {
    id: 'p164', name: 'Keshav Maharaj', wikiTitle: 'Keshav Maharaj', country: 'South Africa', isOverseas: true, age: 36,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'RR', matches: 2, runs: 1, strikeRate: 50.0, average: 1.0, wickets: 2, economy: 7.71,
    basePrice: 100, rating: 82, jersey: 16, initials: 'KM', flag: 'ZA'
  },
  {
    id: 'p165', name: 'Allah Ghazanfar', wikiTitle: 'AM Ghazanfar', country: 'Afghanistan', isOverseas: true, age: 20,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'KKR', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 75, rating: 81, jersey: 70, initials: 'AG', flag: 'AF'
  },
  {
    id: 'p166', name: 'Akeal Hosein', wikiTitle: 'Akeal Hosein', country: 'West Indies', isOverseas: true, age: 33,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'SRH', matches: 1, runs: 16, strikeRate: 160.0, average: 16.0, wickets: 1, economy: 10.0,
    basePrice: 75, rating: 81, jersey: 7, initials: 'AH', flag: 'WI'
  },
  {
    id: 'p167', name: 'Ayush Badoni', wikiTitle: 'Ayush Badoni', country: 'India', isOverseas: false, age: 26,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'LSG', matches: 42, runs: 634, strikeRate: 134.04, average: 24.38, wickets: 2, economy: 9.0,
    basePrice: 40, rating: 81, jersey: 3, initials: 'AB', flag: 'IN'
  },
  {
    id: 'p168', name: 'Abishek Porel', wikiTitle: 'Abishek Porel', country: 'India', isOverseas: false, age: 24,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'DC', matches: 18, runs: 360, strikeRate: 151.9, average: 25.71, wickets: 0, economy: 0,
    basePrice: 40, rating: 81, jersey: 17, initials: 'AP', flag: 'IN'
  },
  {
    id: 'p169', name: 'Abdul Samad', wikiTitle: 'Abdul Samad (cricketer)', country: 'India', isOverseas: false, age: 24,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'SRH', matches: 50, runs: 577, strikeRate: 146.08, average: 19.23, wickets: 2, economy: 12.6,
    basePrice: 40, rating: 80, jersey: 1, initials: 'AS', flag: 'IN'
  },
  {
    id: 'p170', name: 'Shahrukh Khan', wikiTitle: 'Shahrukh Khan (cricketer)', country: 'India', isOverseas: false, age: 31,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'GT', matches: 40, runs: 553, strikeRate: 141.79, average: 20.48, wickets: 0, economy: 0,
    basePrice: 40, rating: 80, jersey: 35, initials: 'SK', flag: 'IN'
  },
  {
    id: 'p171', name: 'Ramandeep Singh', wikiTitle: 'Ramandeep Singh (cricketer)', country: 'India', isOverseas: false, age: 29,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'KKR', matches: 20, runs: 170, strikeRate: 168.32, average: 24.29, wickets: 6, economy: 9.0,
    basePrice: 40, rating: 81, jersey: 10, initials: 'RS', flag: 'IN'
  },
  {
    id: 'p172', name: 'Sameer Rizvi', wikiTitle: 'Sameer Rizvi', country: 'India', isOverseas: false, age: 23,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'CSK', matches: 8, runs: 51, strikeRate: 118.6, average: 12.75, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 14, initials: 'SR', flag: 'IN'
  },
  {
    id: 'p173', name: 'Vaibhav Arora', wikiTitle: 'Vaibhav Arora', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'KKR', matches: 20, runs: 9, strikeRate: 56.25, average: 3.0, wickets: 19, economy: 9.18,
    basePrice: 30, rating: 80, jersey: 77, initials: 'VA', flag: 'IN'
  },
  {
    id: 'p174', name: 'Rasikh Salam', wikiTitle: 'Rasikh Salam', country: 'India', isOverseas: false, age: 26,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'DC', matches: 11, runs: 22, strikeRate: 110.0, average: 7.33, wickets: 10, economy: 10.6,
    basePrice: 30, rating: 79, jersey: 17, initials: 'RS', flag: 'IN'
  },
  {
    id: 'p175', name: 'Mohsin Khan', wikiTitle: 'Mohsin Khan (cricketer)', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'LSG', matches: 24, runs: 25, strikeRate: 83.33, average: 8.33, wickets: 27, economy: 8.51,
    basePrice: 40, rating: 81, jersey: 47, initials: 'MK', flag: 'IN'
  },
  {
    id: 'p176', name: 'Yash Thakur', wikiTitle: 'Yash Thakur', country: 'India', isOverseas: false, age: 27,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'LSG', matches: 19, runs: 0, strikeRate: 0, average: 0, wickets: 24, economy: 10.22,
    basePrice: 30, rating: 79, jersey: 27, initials: 'YT', flag: 'IN'
  },
  {
    id: 'p177', name: 'Simarjeet Singh', wikiTitle: 'Simarjeet Singh', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'CSK', matches: 10, runs: 9, strikeRate: 90.0, average: 9.0, wickets: 9, economy: 8.75,
    basePrice: 30, rating: 78, jersey: 55, initials: 'SS', flag: 'IN'
  },
  {
    id: 'p178', name: 'Vyshak Vijaykumar', wikiTitle: 'Vijaykumar Vyshak', country: 'India', isOverseas: false, age: 29,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'RCB', matches: 11, runs: 14, strikeRate: 127.27, average: 7.0, wickets: 13, economy: 10.17,
    basePrice: 30, rating: 79, jersey: 21, initials: 'VV', flag: 'IN'
  },
  {
    id: 'p179', name: 'Anshul Kamboj', wikiTitle: 'Anshul Kamboj', country: 'India', isOverseas: false, age: 25,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'MI', matches: 3, runs: 2, strikeRate: 100.0, average: 2.0, wickets: 2, economy: 11.4,
    basePrice: 30, rating: 78, jersey: 15, initials: 'AK', flag: 'IN'
  },
  {
    id: 'p180', name: 'Mahipal Lomror', wikiTitle: 'Mahipal Lomror', country: 'India', isOverseas: false, age: 26,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'RCB', matches: 40, runs: 527, strikeRate: 141.29, average: 18.82, wickets: 1, economy: 7.8,
    basePrice: 50, rating: 80, jersey: 6, initials: 'ML', flag: 'IN'
  },
  {
    id: 'p181', name: 'Riyan Suryavanshi', wikiTitle: 'Vaibhav Suryavanshi', country: 'India', isOverseas: false, age: 15,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 12, initials: 'VS', flag: 'IN'
  },
  {
    id: 'p182', name: 'Priyansh Arya', wikiTitle: 'Priyansh Arya', country: 'India', isOverseas: false, age: 25,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 18, initials: 'PA', flag: 'IN'
  },
  {
    id: 'p183', name: 'Harpreet Brar', wikiTitle: 'Harpreet Brar', country: 'India', isOverseas: false, age: 30,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'PBKS', matches: 41, runs: 223, strikeRate: 121.2, average: 18.58, wickets: 25, economy: 7.88,
    basePrice: 40, rating: 80, jersey: 95, initials: 'HB', flag: 'IN'
  },
  {
    id: 'p184', name: 'Manav Suthar', wikiTitle: 'Manav Suthar', country: 'India', isOverseas: false, age: 24,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'GT', matches: 1, runs: 1, strikeRate: 50.0, average: 1.0, wickets: 0, economy: 13.0,
    basePrice: 30, rating: 77, jersey: 22, initials: 'MS', flag: 'IN'
  },
  {
    id: 'p185', name: 'Kumar Kartikeya', wikiTitle: 'Kumar Kartikeya', country: 'India', isOverseas: false, age: 28,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Slow left-arm wrist-spin',
    previousTeam: 'MI', matches: 12, runs: 0, strikeRate: 0, average: 0, wickets: 10, economy: 8.43,
    basePrice: 30, rating: 78, jersey: 25, initials: 'KK', flag: 'IN'
  },
  {
    id: 'p186', name: 'Suyash Prabhudessai', wikiTitle: 'Suyash Prabhudessai', country: 'India', isOverseas: false, age: 28,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'RCB', matches: 11, runs: 126, strikeRate: 116.67, average: 14.0, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 7, initials: 'SP', flag: 'IN'
  },
  {
    id: 'p187', name: 'Abhinav Manohar', wikiTitle: 'Abhinav Manohar', country: 'India', isOverseas: false, age: 31,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'GT', matches: 19, runs: 231, strikeRate: 132.76, average: 16.5, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 14, initials: 'AM', flag: 'IN'
  },
  {
    id: 'p188', name: 'Shubham Dubey', wikiTitle: 'Shubham Dubey', country: 'India', isOverseas: false, age: 32,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'RR', matches: 4, runs: 33, strikeRate: 173.68, average: 16.5, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 91, initials: 'SD', flag: 'IN'
  },
  {
    id: 'p189', name: 'Lalit Yadav', wikiTitle: 'Lalit Yadav (Delhi cricketer)', country: 'India', isOverseas: false, age: 29,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'DC', matches: 27, runs: 305, strikeRate: 105.17, average: 19.06, wickets: 10, economy: 8.5,
    basePrice: 30, rating: 77, jersey: 16, initials: 'LY', flag: 'IN'
  },
  {
    id: 'p190', name: 'Ripal Patel', wikiTitle: 'Ripal Patel', country: 'India', isOverseas: false, age: 30,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'DC', matches: 9, runs: 82, strikeRate: 112.33, average: 13.67, wickets: 0, economy: 0,
    basePrice: 30, rating: 76, jersey: 28, initials: 'RP', flag: 'IN'
  },
  {
    id: 'p191', name: 'Prerak Mankad', wikiTitle: 'Prerak Mankad', country: 'India', isOverseas: false, age: 32,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'LSG', matches: 6, runs: 97, strikeRate: 136.62, average: 32.33, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 11, initials: 'PM', flag: 'IN'
  },
  {
    id: 'p192', name: 'Kuldip Sen', wikiTitle: 'Kuldip Sen', country: 'India', isOverseas: false, age: 29,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'RR', matches: 12, runs: 0, strikeRate: 0, average: 0, wickets: 14, economy: 9.75,
    basePrice: 40, rating: 79, jersey: 19, initials: 'KS', flag: 'IN'
  },
  {
    id: 'p193', name: 'Chetan Sakariya', wikiTitle: 'Chetan Sakariya', country: 'India', isOverseas: false, age: 28,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'KKR', matches: 19, runs: 16, strikeRate: 76.19, average: 5.33, wickets: 20, economy: 8.43,
    basePrice: 50, rating: 79, jersey: 55, initials: 'CS', flag: 'IN'
  },
  {
    id: 'p194', name: 'Kartik Tyagi', wikiTitle: 'Kartik Tyagi', country: 'India', isOverseas: false, age: 25,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'GT', matches: 20, runs: 23, strikeRate: 100.0, average: 11.5, wickets: 15, economy: 9.9,
    basePrice: 40, rating: 79, jersey: 9, initials: 'KT', flag: 'IN'
  },
  {
    id: 'p195', name: 'Kamlesh Nagarkoti', wikiTitle: 'Kamlesh Nagarkoti', country: 'India', isOverseas: false, age: 26,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'DC', matches: 12, runs: 22, strikeRate: 73.33, average: 5.5, wickets: 5, economy: 9.5,
    basePrice: 30, rating: 76, jersey: 5, initials: 'KN', flag: 'IN'
  },
  {
    id: 'p196', name: 'Shivam Mavi', wikiTitle: 'Shivam Mavi', country: 'India', isOverseas: false, age: 27,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'LSG', matches: 32, runs: 51, strikeRate: 96.23, average: 7.29, wickets: 30, economy: 8.71,
    basePrice: 50, rating: 79, jersey: 26, initials: 'SM', flag: 'IN'
  },
  {
    id: 'p197', name: 'Darshan Nalkande', wikiTitle: 'Darshan Nalkande', country: 'India', isOverseas: false, age: 27,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'GT', matches: 6, runs: 12, strikeRate: 100.0, average: 12.0, wickets: 6, economy: 10.7,
    basePrice: 30, rating: 77, jersey: 4, initials: 'DN', flag: 'IN'
  },
  {
    id: 'p198', name: 'Arjun Tendulkar', wikiTitle: 'Arjun Tendulkar', country: 'India', isOverseas: false, age: 26,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: 'MI', matches: 5, runs: 13, strikeRate: 144.44, average: 13.0, wickets: 3, economy: 9.37,
    basePrice: 30, rating: 76, jersey: 24, initials: 'AT', flag: 'IN'
  },
  {
    id: 'p199', name: 'Vishnu Vinod', wikiTitle: 'Vishnu Vinod', country: 'India', isOverseas: false, age: 32,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'MI', matches: 6, runs: 56, strikeRate: 112.0, average: 9.33, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 31, initials: 'VV', flag: 'IN'
  },
  {
    id: 'p200', name: 'Narayan Jagadeesan', wikiTitle: 'Narayan Jagadeesan', country: 'India', isOverseas: false, age: 30,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 13, runs: 162, strikeRate: 110.2, average: 18.0, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 18, initials: 'NJ', flag: 'IN'
  },
  {
    id: 'p201', name: 'Rilee Rossouw', wikiTitle: 'Rilee Rossouw', country: 'South Africa', isOverseas: true, age: 36,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'PBKS', matches: 22, runs: 473, strikeRate: 152.09, average: 24.89, wickets: 0, economy: 0,
    basePrice: 150, rating: 82, jersey: 22, initials: 'RR', flag: 'ZA'
  },
  {
    id: 'p202', name: 'Rassie van der Dussen', wikiTitle: 'Rassie van der Dussen', country: 'South Africa', isOverseas: true, age: 37,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 3, runs: 22, strikeRate: 91.67, average: 7.33, wickets: 0, economy: 0,
    basePrice: 150, rating: 81, jersey: 72, initials: 'RD', flag: 'ZA'
  },
  {
    id: 'p203', name: 'Sherfane Rutherford', wikiTitle: 'Sherfane Rutherford', country: 'West Indies', isOverseas: true, age: 27,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'KKR', matches: 10, runs: 106, strikeRate: 120.45, average: 15.14, wickets: 1, economy: 9.0,
    basePrice: 100, rating: 81, jersey: 50, initials: 'SR', flag: 'WI'
  },
  {
    id: 'p204', name: 'Kyle Mayers', wikiTitle: 'Kyle Mayers', country: 'West Indies', isOverseas: true, age: 34,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'LSG', matches: 13, runs: 379, strikeRate: 144.11, average: 29.15, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 71, initials: 'KM', flag: 'WI'
  },
  {
    id: 'p205', name: 'Chris Woakes', wikiTitle: 'Chris Woakes', country: 'England', isOverseas: true, age: 37,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'PBKS', matches: 21, runs: 78, strikeRate: 101.3, average: 13.0, wickets: 30, economy: 8.97,
    basePrice: 150, rating: 82, jersey: 19, initials: 'CW', flag: 'GB'
  },
  {
    id: 'p206', name: 'Jason Roy', wikiTitle: 'Jason Roy', country: 'England', isOverseas: true, age: 36,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 21, runs: 614, strikeRate: 138.6, average: 29.24, wickets: 0, economy: 0,
    basePrice: 150, rating: 82, jersey: 20, initials: 'JR', flag: 'GB'
  },
  {
    id: 'p207', name: 'Dawid Malan', wikiTitle: 'Dawid Malan', country: 'England', isOverseas: true, age: 39,
    role: 'Batter', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'PBKS', matches: 1, runs: 26, strikeRate: 100.0, average: 26.0, wickets: 0, economy: 0,
    basePrice: 100, rating: 80, jersey: 29, initials: 'DM', flag: 'GB'
  },
  {
    id: 'p208', name: 'Tom Banton', wikiTitle: 'Tom Banton', country: 'England', isOverseas: true, age: 27,
    role: 'Wicketkeeper', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'KKR', matches: 2, runs: 18, strikeRate: 81.82, average: 9.0, wickets: 0, economy: 0,
    basePrice: 100, rating: 79, jersey: 18, initials: 'TB', flag: 'GB'
  },
  {
    id: 'p209', name: 'Matthew Short', wikiTitle: 'Matthew Short', country: 'Australia', isOverseas: true, age: 30,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'PBKS', matches: 6, runs: 117, strikeRate: 127.17, average: 19.5, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 12, initials: 'MS', flag: 'AU'
  },
  {
    id: 'p210', name: 'Aaron Hardie', wikiTitle: 'Aaron Hardie', country: 'Australia', isOverseas: true, age: 27,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 80, jersey: 20, initials: 'AH', flag: 'AU'
  },
  {
    id: 'p211', name: 'Xavier Bartlett', wikiTitle: 'Xavier Bartlett', country: 'Australia', isOverseas: true, age: 27,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 75, rating: 80, jersey: 37, initials: 'XB', flag: 'AU'
  },
  {
    id: 'p212', name: 'Riley Meredith', wikiTitle: 'Riley Meredith', country: 'Australia', isOverseas: true, age: 30,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'MI', matches: 18, runs: 2, strikeRate: 50.0, average: 2.0, wickets: 19, economy: 9.76,
    basePrice: 100, rating: 80, jersey: 29, initials: 'RM', flag: 'AU'
  },
  {
    id: 'p213', name: 'Jhye Richardson', wikiTitle: 'Jhye Richardson', country: 'Australia', isOverseas: true, age: 30,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'DC', matches: 3, runs: 15, strikeRate: 62.5, average: 7.5, wickets: 3, economy: 10.64,
    basePrice: 150, rating: 82, jersey: 60, initials: 'JR', flag: 'AU'
  },
  {
    id: 'p214', name: 'Kwena Maphaka', wikiTitle: 'Kwena Maphaka', country: 'South Africa', isOverseas: true, age: 20,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast',
    previousTeam: 'MI', matches: 2, runs: 0, strikeRate: 0, average: 0, wickets: 1, economy: 14.8,
    basePrice: 75, rating: 79, jersey: 81, initials: 'KM', flag: 'ZA'
  },
  {
    id: 'p215', name: 'Lungi Ngidi', wikiTitle: 'Lungi Ngidi', country: 'South Africa', isOverseas: true, age: 30,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'DC', matches: 14, runs: 0, strikeRate: 0, average: 0, wickets: 25, economy: 8.3,
    basePrice: 100, rating: 83, jersey: 22, initials: 'LN', flag: 'ZA'
  },
  {
    id: 'p216', name: 'Nandre Burger', wikiTitle: 'Nandre Burger', country: 'South Africa', isOverseas: true, age: 31,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast',
    previousTeam: 'RR', matches: 6, runs: 0, strikeRate: 0, average: 0, wickets: 7, economy: 8.5,
    basePrice: 100, rating: 82, jersey: 71, initials: 'NB', flag: 'ZA'
  },
  {
    id: 'p217', name: 'Jacob Bethell', wikiTitle: 'Jacob Bethell', country: 'England', isOverseas: true, age: 23,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 82, initials: 'JB', flag: 'GB'
  },
  {
    id: 'p218', name: 'Jamie Overton', wikiTitle: 'Jamie Overton', country: 'England', isOverseas: true, age: 32,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 24, initials: 'JO', flag: 'GB'
  },
  {
    id: 'p219', name: 'Gus Atkinson', wikiTitle: 'Gus Atkinson', country: 'England', isOverseas: true, age: 28,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'KKR', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 150, rating: 83, jersey: 37, initials: 'GA', flag: 'GB'
  },
  {
    id: 'p220', name: 'Brydon Carse', wikiTitle: 'Brydon Carse', country: 'England', isOverseas: true, age: 31,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 81, jersey: 32, initials: 'BC', flag: 'GB'
  },
  {
    id: 'p221', name: 'Kamindu Mendis', wikiTitle: 'Kamindu Mendis', country: 'Sri Lanka', isOverseas: true, age: 28,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 75, rating: 81, jersey: 21, initials: 'KM', flag: 'LK'
  },
  {
    id: 'p222', name: 'Eshan Malinga', wikiTitle: 'Eshan Malinga', country: 'Sri Lanka', isOverseas: true, age: 25,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 75, rating: 79, jersey: 99, initials: 'EM', flag: 'LK'
  },
  {
    id: 'p223', name: 'Taskin Ahmed', wikiTitle: 'Taskin Ahmed', country: 'Bangladesh', isOverseas: true, age: 31,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 100, rating: 82, jersey: 3, initials: 'TA', flag: 'BD'
  },
  {
    id: 'p224', name: 'Gulbadin Naib', wikiTitle: 'Gulbadin Naib', country: 'Afghanistan', isOverseas: true, age: 35,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'DC', matches: 2, runs: 19, strikeRate: 111.76, average: 9.5, wickets: 0, economy: 0,
    basePrice: 75, rating: 80, jersey: 14, initials: 'GN', flag: 'AF'
  },
  {
    id: 'p225', name: 'Karim Janat', wikiTitle: 'Karim Janat', country: 'Afghanistan', isOverseas: true, age: 28,
    role: 'All-Rounder', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 75, rating: 79, jersey: 11, initials: 'KJ', flag: 'AF'
  },
  {
    id: 'p226', name: 'Shamar Joseph', wikiTitle: 'Shamar Joseph', country: 'West Indies', isOverseas: true, age: 27,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'LSG', matches: 1, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 11.75,
    basePrice: 75, rating: 80, jersey: 70, initials: 'SJ', flag: 'WI'
  },
  {
    id: 'p227', name: 'Obed McCoy', wikiTitle: 'Obed McCoy', country: 'West Indies', isOverseas: true, age: 29,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm fast-medium',
    previousTeam: 'RR', matches: 7, runs: 8, strikeRate: 160.0, average: 8.0, wickets: 11, economy: 9.17,
    basePrice: 75, rating: 79, jersey: 61, initials: 'OM', flag: 'WI'
  },
  {
    id: 'p228', name: 'Adam Milne', wikiTitle: 'Adam Milne', country: 'New Zealand', isOverseas: true, age: 34,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'CSK', matches: 10, runs: 23, strikeRate: 76.67, average: 5.75, wickets: 7, economy: 9.62,
    basePrice: 100, rating: 80, jersey: 20, initials: 'AM', flag: 'NZ'
  },
  {
    id: 'p229', name: 'Tim Southee', wikiTitle: 'Tim Southee', country: 'New Zealand', isOverseas: true, age: 37,
    role: 'Fast Bowler', category: 'Overseas Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'KKR', matches: 54, runs: 120, strikeRate: 123.71, average: 10.91, wickets: 47, economy: 8.67,
    basePrice: 150, rating: 82, jersey: 38, initials: 'TS', flag: 'NZ'
  },
  {
    id: 'p230', name: 'Ish Sodhi', wikiTitle: 'Ish Sodhi', country: 'New Zealand', isOverseas: true, age: 34,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: 'RR', matches: 8, runs: 7, strikeRate: 58.33, average: 3.5, wickets: 9, economy: 6.69,
    basePrice: 75, rating: 80, jersey: 61, initials: 'IS', flag: 'NZ'
  },
  {
    id: 'p231', name: 'Tabraiz Shamsi', wikiTitle: 'Tabraiz Shamsi', country: 'South Africa', isOverseas: true, age: 36,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Slow left-arm wrist-spin',
    previousTeam: 'RR', matches: 5, runs: 2, strikeRate: 66.67, average: 2.0, wickets: 3, economy: 8.85,
    basePrice: 100, rating: 81, jersey: 26, initials: 'TS', flag: 'ZA'
  },
  {
    id: 'p232', name: 'Siddarth Kaul', wikiTitle: 'Siddarth Kaul', country: 'India', isOverseas: false, age: 36,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'RCB', matches: 55, runs: 22, strikeRate: 52.38, average: 3.67, wickets: 58, economy: 8.62,
    basePrice: 50, rating: 78, jersey: 75, initials: 'SK', flag: 'IN'
  },
  {
    id: 'p233', name: 'Varun Aaron', wikiTitle: 'Varun Aaron', country: 'India', isOverseas: false, age: 37,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast',
    previousTeam: 'GT', matches: 52, runs: 50, strikeRate: 81.97, average: 7.14, wickets: 44, economy: 8.94,
    basePrice: 50, rating: 77, jersey: 77, initials: 'VA', flag: 'IN'
  },
  {
    id: 'p234', name: 'Basil Thampi', wikiTitle: 'Basil Thampi', country: 'India', isOverseas: false, age: 33,
    role: 'Fast Bowler', category: 'Fast Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm fast-medium',
    previousTeam: 'MI', matches: 25, runs: 32, strikeRate: 76.19, average: 8.0, wickets: 22, economy: 9.76,
    basePrice: 30, rating: 76, jersey: 30, initials: 'BT', flag: 'IN'
  },
  {
    id: 'p235', name: 'K Gowtham', wikiTitle: 'Krishnappa Gowtham', country: 'India', isOverseas: false, age: 38,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'LSG', matches: 36, runs: 247, strikeRate: 162.5, average: 13.72, wickets: 21, economy: 8.2,
    basePrice: 50, rating: 78, jersey: 27, initials: 'KG', flag: 'IN'
  },
  {
    id: 'p236', name: 'Jayant Yadav', wikiTitle: 'Jayant Yadav', country: 'India', isOverseas: false, age: 36,
    role: 'Spin Bowler', category: 'Spin Bowlers', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'GT', matches: 20, runs: 40, strikeRate: 111.11, average: 10.0, wickets: 9, economy: 6.87,
    basePrice: 50, rating: 77, jersey: 22, initials: 'JY', flag: 'IN'
  },
  {
    id: 'p237', name: 'Rishi Dhawan', wikiTitle: 'Rishi Dhawan', country: 'India', isOverseas: false, age: 36,
    role: 'All-Rounder', category: 'All-Rounders', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium-fast',
    previousTeam: 'PBKS', matches: 39, runs: 210, strikeRate: 113.51, average: 16.15, wickets: 25, economy: 7.98,
    basePrice: 50, rating: 78, jersey: 19, initials: 'RD', flag: 'IN'
  },
  {
    id: 'p238', name: 'Mandeep Singh', wikiTitle: 'Mandeep Singh', country: 'India', isOverseas: false, age: 34,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm medium',
    previousTeam: 'KKR', matches: 111, runs: 1706, strikeRate: 123.53, average: 21.33, wickets: 0, economy: 0,
    basePrice: 50, rating: 78, jersey: 91, initials: 'MS', flag: 'IN'
  },
  {
    id: 'p239', name: 'Hanuma Vihari', wikiTitle: 'Hanuma Vihari', country: 'India', isOverseas: false, age: 33,
    role: 'Batter', category: 'Batters', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'DC', matches: 24, runs: 284, strikeRate: 88.47, average: 14.2, wickets: 1, economy: 6.5,
    basePrice: 50, rating: 77, jersey: 9, initials: 'HV', flag: 'IN'
  },
  {
    id: 'p240', name: 'Anmolpreet Singh', wikiTitle: 'Anmolpreet Singh', country: 'India', isOverseas: false, age: 28,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'SRH', matches: 9, runs: 139, strikeRate: 128.7, average: 15.44, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 4, initials: 'AS', flag: 'IN'
  },
  {
    id: 'p241', name: 'Atharva Taide', wikiTitle: 'Atharva Taide', country: 'India', isOverseas: false, age: 26,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: 'PBKS', matches: 9, runs: 247, strikeRate: 146.15, average: 27.44, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 27, initials: 'AT', flag: 'IN'
  },
  {
    id: 'p242', name: 'Musheer Khan', wikiTitle: 'Musheer Khan', country: 'India', isOverseas: false, age: 21,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Slow left-arm orthodox',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 97, initials: 'MK', flag: 'IN'
  },
  {
    id: 'p243', name: 'Vipraj Nigam', wikiTitle: 'Vipraj Nigam', country: 'India', isOverseas: false, age: 22,
    role: 'All-Rounder', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 14, initials: 'VN', flag: 'IN'
  },
  {
    id: 'p244', name: 'Zeeshan Ansari', wikiTitle: 'Zeeshan Ansari', country: 'India', isOverseas: false, age: 27,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 23, initials: 'ZA', flag: 'IN'
  },
  {
    id: 'p245', name: 'Digvesh Rathi', wikiTitle: 'Digvesh Rathi', country: 'India', isOverseas: false, age: 26,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm legbreak',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 19, initials: 'DR', flag: 'IN'
  },
  {
    id: 'p246', name: 'Ashwani Kumar', wikiTitle: 'Ashwani Kumar (cricketer)', country: 'India', isOverseas: false, age: 25,
    role: 'Fast Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Left-arm medium-fast',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 25, initials: 'AK', flag: 'IN'
  },
  {
    id: 'p247', name: 'Vignesh Puthur', wikiTitle: 'Vignesh Puthur', country: 'India', isOverseas: false, age: 25,
    role: 'Spin Bowler', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: 'Slow left-arm wrist-spin',
    previousTeam: null, matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 88, initials: 'VP', flag: 'IN'
  },
  {
    id: 'p248', name: 'Urvil Patel', wikiTitle: 'Urvil Patel', country: 'India', isOverseas: false, age: 28,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: '-',
    previousTeam: 'GT', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 79, jersey: 7, initials: 'UP', flag: 'IN'
  },
  {
    id: 'p249', name: 'Robin Minz', wikiTitle: 'Robin Minz', country: 'India', isOverseas: false, age: 24,
    role: 'Wicketkeeper', category: 'Uncapped Players', battingStyle: 'Left-hand bat', bowlingStyle: '-',
    previousTeam: 'GT', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 78, jersey: 63, initials: 'RM', flag: 'IN'
  },
  {
    id: 'p250', name: 'Swastik Chikara', wikiTitle: 'Swastik Chikara', country: 'India', isOverseas: false, age: 21,
    role: 'Batter', category: 'Uncapped Players', battingStyle: 'Right-hand bat', bowlingStyle: 'Right-arm offbreak',
    previousTeam: 'DC', matches: 0, runs: 0, strikeRate: 0, average: 0, wickets: 0, economy: 0,
    basePrice: 30, rating: 77, jersey: 17, initials: 'SC', flag: 'IN'
  }
];

export const PLAYER_MAP = Object.fromEntries(PLAYERS.map((p) => [p.id, p]));
