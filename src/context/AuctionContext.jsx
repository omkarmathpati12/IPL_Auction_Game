import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { TEAMS, TEAM_MAP } from '../data/teams.js';
import { PLAYERS, PLAYER_MAP } from '../data/players.js';
import {
  DEFAULT_RULES,
  buildUniqueAuctionQueue,
  formatCurrency,
  generateCommentary,
  generateInviteCode,
  getMinimumNextBid
} from '../data/auctionRules.js';
import { audioEngine } from '../components/AudioManager.jsx';
import {
  claimAuctionTeam,
  createAuctionRoom,
  isRealtimeConfigured,
  joinAuctionRoom,
  publishAuctionState,
  publishAuctionTimer,
  removeAuctionCommand,
  sendAuctionCommand,
  subscribeAuctionCommands,
  subscribeAuctionRoom
} from '../services/auctionRealtime.js';

const STORAGE_KEY = 'ipl_mega_auction_2026_v2';
const AuctionContext = createContext(null);

function updateInviteUrl(inviteCode) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (inviteCode) url.searchParams.set('join', inviteCode);
  else url.searchParams.delete('join');
  window.history.replaceState(window.history.state, '', url.toString());
}

function createInitialTeamsState(rules) {
  const obj = {};
  const rtmCardsPerTeam = Number.isFinite(rules.rtmCardsPerTeam)
    ? rules.rtmCardsPerTeam
    : DEFAULT_RULES.rtmCardsPerTeam;
  for (const t of TEAMS) {
    obj[t.id] = {
      teamId: t.id,
      ownerName: t.shortName,
      isActive: false,
      purseLakhs: rules.initialPurseLakhs,
      spentLakhs: 0,
      rtmRemaining: rtmCardsPerTeam,
      playerIds: [],
      bidsCount: 0
    };
  }
  return obj;
}

function buildFreshState(rules = DEFAULT_RULES, inviteCode = generateInviteCode()) {
  const auctionRules = { ...DEFAULT_RULES, ...rules };
  const queue = buildUniqueAuctionQueue(PLAYERS);
  return {
    version: 2,
    inviteCode,
    screen: 'welcome', // 'welcome' | 'teams' | 'auction' | 'results'
    rules: auctionRules,
    participants: [], // Strictly 1 human team on this device (+ optional AI rivals)
    waitingForTeams: false,
    myTeamId: null, // Strictly locked single team for this device
    aiRivalsEnabled: true, // Simulates rival IPL franchises on single-device play
    isHost: false,
    hostName: 'Auction Host',
    teams: createInitialTeamsState(auctionRules),
    queue,
    currentPlayerId: queue[0] || null,
    playerResults: {},
    currentBid: null,
    currentBidsLog: [],
    recentTwoTeams: [],
    timerSeconds: auctionRules.countdownSeconds,
    timerRunning: false,
    auctionEnded: false, // Trades unlock strictly when true!
    rtmPrompt: null,
    trades: [],
    chatMessages: [
      {
        id: 'sys_welcome',
        sender: 'SYSTEM',
        teamId: null,
        isHost: true,
        isVoice: false,
        text: 'Welcome to the live IPL Mega Auction chat! Use quick reactions, text, or Mic Talk.',
        ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ],
    commentary: 'Welcome to the IPL Mega Auction 2026 Live Broadcast!',
    commentaryFeed: [],
    lastSaleBanner: null,
    surpriseActive: null,
    createdAt: Date.now()
  };
}

function isRecord(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function normalizeSessionState(session, fallbackState, preserveTimer = false) {
  const saved = isRecord(session) ? session : {};
  const rules = { ...DEFAULT_RULES, ...(isRecord(saved.rules) ? saved.rules : {}) };
  const initialTeams = createInitialTeamsState(rules);
  const savedTeams = isRecord(saved.teams) ? saved.teams : {};
  const teams = {};

  for (const team of TEAMS) {
    const stored = isRecord(savedTeams[team.id]) ? savedTeams[team.id] : {};
    const initial = initialTeams[team.id];
    teams[team.id] = {
      ...initial,
      ...stored,
      teamId: team.id,
      ownerName: typeof stored.ownerName === 'string' ? stored.ownerName : initial.ownerName,
      isActive: Boolean(stored.isActive),
      purseLakhs: Number.isFinite(stored.purseLakhs) ? stored.purseLakhs : initial.purseLakhs,
      spentLakhs: Number.isFinite(stored.spentLakhs) ? stored.spentLakhs : 0,
      rtmRemaining: Number.isFinite(stored.rtmRemaining) ? stored.rtmRemaining : initial.rtmRemaining,
      playerIds: Array.isArray(stored.playerIds) ? stored.playerIds : [],
      bidsCount: Number.isFinite(stored.bidsCount) ? stored.bidsCount : 0
    };
  }

  return {
    ...fallbackState,
    ...saved,
    inviteCode: typeof saved.inviteCode === 'string' ? saved.inviteCode : fallbackState.inviteCode,
    screen: ['welcome', 'teams', 'auction', 'results'].includes(saved.screen) ? saved.screen : fallbackState.screen,
    rules,
    participants: Array.isArray(saved.participants) ? saved.participants : [],
    waitingForTeams: Boolean(saved.waitingForTeams),
    myTeamId: TEAM_MAP[saved.myTeamId] ? saved.myTeamId : null,
    aiRivalsEnabled: typeof saved.aiRivalsEnabled === 'boolean' ? saved.aiRivalsEnabled : fallbackState.aiRivalsEnabled,
    isHost: Boolean(saved.isHost),
    hostName: typeof saved.hostName === 'string' ? saved.hostName : fallbackState.hostName,
    teams,
    queue: Array.isArray(saved.queue) ? saved.queue : fallbackState.queue,
    currentPlayerId: Object.prototype.hasOwnProperty.call(saved, 'currentPlayerId')
      ? saved.currentPlayerId
      : saved.auctionEnded || saved.screen === 'results'
        ? null
        : fallbackState.currentPlayerId,
    playerResults: isRecord(saved.playerResults) ? saved.playerResults : {},
    currentBid: isRecord(saved.currentBid) ? saved.currentBid : null,
    currentBidsLog: Array.isArray(saved.currentBidsLog) ? saved.currentBidsLog : [],
    recentTwoTeams: Array.isArray(saved.recentTwoTeams) ? saved.recentTwoTeams : [],
    timerSeconds: Number.isFinite(saved.timerSeconds) ? saved.timerSeconds : rules.countdownSeconds,
    timerRunning: preserveTimer && Boolean(saved.timerRunning),
    auctionEnded: Boolean(saved.auctionEnded),
    rtmPrompt: isRecord(saved.rtmPrompt) ? saved.rtmPrompt : null,
    trades: Array.isArray(saved.trades) ? saved.trades : [],
    chatMessages: Array.isArray(saved.chatMessages) ? saved.chatMessages : fallbackState.chatMessages,
    commentary: typeof saved.commentary === 'string' ? saved.commentary : fallbackState.commentary,
    commentaryFeed: Array.isArray(saved.commentaryFeed) ? saved.commentaryFeed : [],
    lastSaleBanner: isRecord(saved.lastSaleBanner) ? saved.lastSaleBanner : null,
    surpriseActive: isRecord(saved.surpriseActive) ? saved.surpriseActive : null,
    createdAt: Number.isFinite(saved.createdAt) ? saved.createdAt : fallbackState.createdAt
  };
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 2 || !parsed.teams) return null;
    return parsed;
  } catch {
    return null;
  }
}

function pushCommentary(feed, text) {
  const next = [
    { id: Date.now() + Math.random(), text, ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) },
    ...feed
  ];
  return next.slice(0, 12);
}

function findNextPlayerId(queue, playerResults, currentId) {
  for (const id of queue) {
    if (id !== currentId && !playerResults[id]) return id;
  }
  return null;
}

function canTeamBuyPlayer(teamState, player, amountLakhs, rules) {
  if (!teamState || !player) return { ok: false, reason: 'Invalid team or player.' };
  if (teamState.playerIds.length >= rules.maxSquadSize) {
    return { ok: false, reason: `${teamState.teamId} squad is full (${rules.maxSquadSize}/${rules.maxSquadSize}).` };
  }
  if (player.isOverseas) {
    const osCount = teamState.playerIds.filter((pid) => PLAYER_MAP[pid]?.isOverseas).length;
    if (osCount >= rules.overseasLimit) {
      return { ok: false, reason: `${teamState.teamId} reached overseas limit (${rules.overseasLimit}).` };
    }
  }
  if (amountLakhs > teamState.purseLakhs) {
    return { ok: false, reason: `Insufficient purse! Only ${formatCurrency(teamState.purseLakhs)} left.` };
  }
  return { ok: true };
}

function deduplicateParticipants(participants = []) {
  const seen = new Set();
  return participants.filter((p) => {
    if (!p?.teamId || seen.has(p.teamId)) return false;
    seen.add(p.teamId);
    return true;
  });
}

function areAllTeamsSelected(participants = []) {
  const selectedTeamIds = new Set(participants.map((participant) => participant?.teamId).filter(Boolean));
  return TEAMS.every((team) => selectedTeamIds.has(team.id));
}

function auctionReducer(state, action) {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, screen: action.screen, timerRunning: action.screen === 'auction' && !state.auctionEnded ? true : false };

    case 'NEW_AUCTION': {
      const fresh = buildFreshState(state.rules, action.inviteCode || generateInviteCode());
      return {
        ...fresh,
        aiRivalsEnabled: typeof action.aiRivalsEnabled === 'boolean' ? action.aiRivalsEnabled : false,
        isHost: Boolean(action.isHost),
        screen: 'teams'
      };
    }

    case 'UPDATE_RULES': {
      const nextRules = { ...DEFAULT_RULES, ...state.rules, ...action.rules };
      const hasSales = Object.keys(state.playerResults).length > 0;
      const nextTeams = { ...state.teams };
      if (!hasSales) {
        for (const tid of Object.keys(nextTeams)) {
          nextTeams[tid] = {
            ...nextTeams[tid],
            purseLakhs: nextRules.initialPurseLakhs,
            rtmRemaining: nextRules.rtmCardsPerTeam
          };
        }
      }
      return {
        ...state,
        rules: nextRules,
        teams: nextTeams,
        timerSeconds: state.currentBid ? state.timerSeconds : nextRules.countdownSeconds
      };
    }

    case 'SET_HOST_CONFIG':
      return {
        ...state,
        isHost: typeof action.isHost === 'boolean' ? action.isHost : state.isHost,
        hostName: typeof action.hostName === 'string' ? action.hostName : state.hostName,
        aiRivalsEnabled: typeof action.aiRivalsEnabled === 'boolean' ? action.aiRivalsEnabled : state.aiRivalsEnabled
      };

    case 'SELECT_DEVICE_TEAM': {
      // Strictly ONE team per device! Replaces any previous selection on this device.
      const { teamId, ownerName } = action;
      if (!teamId || !TEAM_MAP[teamId]) return state;
      const cleanName = (ownerName || '').trim() || `${teamId} Owner`;
      const nextTeams = { ...state.teams };
      for (const tid of Object.keys(nextTeams)) {
        const isMine = tid === teamId;
        const isAI = state.aiRivalsEnabled && !isMine;
        nextTeams[tid] = {
          ...nextTeams[tid],
          isActive: isMine || isAI,
          ownerName: isMine ? cleanName : isAI ? `${tid} (AI)` : TEAM_MAP[tid].shortName
        };
      }
      const list = [{ id: 'device_owner', name: cleanName, teamId }];
      if (state.aiRivalsEnabled) {
        for (const t of TEAMS) {
          if (t.id !== teamId) {
            list.push({ id: `ai_${t.id}`, name: `${t.shortName} (AI)`, teamId: t.id, isAI: true });
          }
        }
      }
      return {
        ...state,
        myTeamId: teamId,
        participants: list,
        teams: nextTeams
      };
    }

    case 'SET_PARTICIPANTS': {
      const uniqueList = deduplicateParticipants(action.participants);
      const nextTeams = { ...state.teams };
      for (const tid of Object.keys(nextTeams)) {
        nextTeams[tid] = { ...nextTeams[tid], isActive: false, ownerName: TEAM_MAP[tid].shortName };
      }
      for (const p of uniqueList) {
        if (nextTeams[p.teamId]) {
          nextTeams[p.teamId] = {
            ...nextTeams[p.teamId],
            isActive: true,
            ownerName: p.name.trim() || TEAM_MAP[p.teamId].shortName
          };
        }
      }
      const nextMyTeam = Object.prototype.hasOwnProperty.call(action, 'myTeamId')
        ? action.myTeamId
        : uniqueList.some((p) => p.teamId === state.myTeamId)
          ? state.myTeamId
          : uniqueList[0]?.teamId || null;

      return {
        ...state,
        participants: uniqueList,
        teams: nextTeams,
        myTeamId: action.myTeamId && uniqueList.some((participant) => participant.teamId === action.myTeamId)
          ? action.myTeamId
          : nextMyTeam
      };
    }

    case 'WAIT_FOR_TEAMS':
      return { ...state, waitingForTeams: true };

    case 'START_AUCTION': {
      if (state.screen !== 'teams' || !areAllTeamsSelected(state.participants)) return state;
      const nextPlayerId = state.currentPlayerId && !state.playerResults[state.currentPlayerId]
        ? state.currentPlayerId
        : findNextPlayerId(state.queue, state.playerResults, null);
      const player = PLAYER_MAP[nextPlayerId];
      const line = player
        ? generateCommentary('new_player', { name: player.name, basePrice: player.basePrice, category: player.category, country: player.country })
        : 'Auction complete!';

      return {
        ...state,
        waitingForTeams: false,
        screen: nextPlayerId ? 'auction' : 'results',
        auctionEnded: !nextPlayerId,
        currentPlayerId: nextPlayerId,
        currentBid: null,
        currentBidsLog: [],
        recentTwoTeams: [],
        timerSeconds: state.rules.countdownSeconds,
        timerRunning: Boolean(nextPlayerId),
        rtmPrompt: null,
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'PLACE_BID': {
      const { teamId, amountLakhs, participantName, isAI } = action;
      if (action.remoteUid) {
        const owner = state.participants.find((participant) => participant.teamId === teamId);
        if (!owner || owner.uid !== action.remoteUid) return state;
      } else if (!isAI && (!state.myTeamId || teamId !== state.myTeamId)) {
        return state;
      }
      if (isAI && (!state.aiRivalsEnabled || teamId === state.myTeamId)) return state;
      const player = PLAYER_MAP[state.currentPlayerId];
      const teamState = state.teams[teamId];
      if (!player || !teamState || state.auctionEnded || state.rtmPrompt || state.lastSaleBanner?.type === 'sold' || state.lastSaleBanner?.type === 'unsold') {
        return state;
      }

      const minBid = getMinimumNextBid(state.currentBid?.amountLakhs || 0, player.basePrice, Boolean(state.currentBid));
      if (state.currentBid && amountLakhs < minBid) return state;
      if (!state.currentBid && amountLakhs < player.basePrice) return state;
      if (!canTeamBuyPlayer(teamState, player, amountLakhs, state.rules).ok) return state;

      const prevTeam = state.currentBid?.teamId;
      const warTeams = prevTeam && prevTeam !== teamId
        ? [prevTeam, teamId]
        : state.recentTwoTeams.includes(teamId)
          ? state.recentTwoTeams
          : [...state.recentTwoTeams.slice(-1), teamId];

      const isWar = warTeams.length === 2 && prevTeam && prevTeam !== teamId;
      const line = generateCommentary('bid', {
        teamShort: teamId,
        teamName: TEAM_MAP[teamId].name,
        playerName: player.name,
        amount: amountLakhs,
        war: isWar,
        prevShort: prevTeam || ''
      });

      const bidEntry = {
        teamId,
        participantName: participantName || teamState.ownerName,
        amountLakhs,
        ts: Date.now()
      };

      return {
        ...state,
        teams: {
          ...state.teams,
          [teamId]: { ...teamState, bidsCount: (teamState.bidsCount || 0) + 1 }
        },
        currentBid: { amountLakhs, teamId, participantName: bidEntry.participantName },
        currentBidsLog: [bidEntry, ...state.currentBidsLog].slice(0, 30),
        recentTwoTeams: warTeams,
        timerSeconds: state.rules.countdownSeconds, // Always resets cleanly to 10s
        timerRunning: true,
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'TICK_TIMER': {
      if (!state.timerRunning || state.auctionEnded || state.rtmPrompt || !state.currentPlayerId) return state;
      const nextSec = Math.max(0, state.timerSeconds - 1);
      let line = state.commentary;
      let feed = state.commentaryFeed;
      if (state.currentBid && (nextSec === 3 || nextSec === 2 || nextSec === 1)) {
        const player = PLAYER_MAP[state.currentPlayerId];
        line = generateCommentary(`tick_${nextSec}`, {
          teamShort: state.currentBid.teamId,
          playerName: player?.name || '',
          amount: state.currentBid.amountLakhs
        });
        feed = pushCommentary(feed, line);
      }
      return { ...state, timerSeconds: nextSec, commentary: line, commentaryFeed: feed };
    }

    case 'RESOLVE_LOT': {
      const player = PLAYER_MAP[state.currentPlayerId];
      if (!player || state.rtmPrompt || state.auctionEnded) return state;

      if (!state.currentBid) {
        const line = generateCommentary('unsold', { name: player.name, playerName: player.name, basePrice: player.basePrice });
        return {
          ...state,
          timerRunning: false,
          playerResults: {
            ...state.playerResults,
            [player.id]: { status: 'unsold', teamId: null, priceLakhs: 0, viaRTM: false, bidHistory: [] }
          },
          lastSaleBanner: { type: 'unsold', playerId: player.id, teamId: null, amountLakhs: 0, ts: Date.now() },
          commentary: line,
          commentaryFeed: pushCommentary(state.commentaryFeed, line)
        };
      }

      const { teamId: winnerTeamId, amountLakhs } = state.currentBid;
      const winnerState = state.teams[winnerTeamId];
      const line = generateCommentary('sold', {
        playerName: player.name,
        teamName: TEAM_MAP[winnerTeamId].name,
        teamShort: winnerTeamId,
        amount: amountLakhs
      });

      return {
        ...state,
        timerRunning: false,
        teams: {
          ...state.teams,
          [winnerTeamId]: {
            ...winnerState,
            purseLakhs: winnerState.purseLakhs - amountLakhs,
            spentLakhs: winnerState.spentLakhs + amountLakhs,
            playerIds: [...winnerState.playerIds, player.id]
          }
        },
        playerResults: {
          ...state.playerResults,
          [player.id]: { status: 'sold', teamId: winnerTeamId, priceLakhs: amountLakhs, bidHistory: state.currentBidsLog }
        },
        lastSaleBanner: { type: 'sold', playerId: player.id, teamId: winnerTeamId, amountLakhs, ts: Date.now() },
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'NEXT_PLAYER': {
      const targetId = action.playerId || findNextPlayerId(state.queue, state.playerResults, state.currentPlayerId);
      if (!targetId) {
        return {
          ...state,
          lastSaleBanner: null,
          currentPlayerId: null,
          timerRunning: false,
          auctionEnded: true,
          screen: 'results',
          commentary: generateCommentary('host_ended')
        };
      }
      const player = PLAYER_MAP[targetId];
      const line = generateCommentary('new_player', {
        name: player.name,
        basePrice: player.basePrice,
        category: player.category,
        country: player.country
      });
      return {
        ...state,
        currentPlayerId: targetId,
        currentBid: null,
        currentBidsLog: [],
        recentTwoTeams: [],
        lastSaleBanner: null,
        surpriseActive: null,
        rtmPrompt: null,
        timerSeconds: state.rules.countdownSeconds,
        timerRunning: true,
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'END_AUCTION': {
      const line = generateCommentary('host_ended');
      return {
        ...state,
        timerRunning: false,
        lastSaleBanner: null,
        rtmPrompt: null,
        auctionEnded: true,
        screen: 'results',
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'CLEAR_BANNER':
      return { ...state, lastSaleBanner: null };

    case 'TRIGGER_SURPRISE': {
      const remaining = state.queue.filter((id) => !state.playerResults[id] && id !== state.currentPlayerId);
      if (remaining.length === 0) return state;
      const pickedId = remaining[Math.floor(Math.random() * remaining.length)];
      const player = PLAYER_MAP[pickedId];
      const line = generateCommentary('surprise', { name: player.name });
      return {
        ...state,
        currentPlayerId: pickedId,
        currentBid: null,
        currentBidsLog: [],
        recentTwoTeams: [],
        lastSaleBanner: null,
        rtmPrompt: null,
        timerSeconds: state.rules.countdownSeconds,
        timerRunning: true,
        surpriseActive: { playerId: pickedId, ts: Date.now() },
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'CLEAR_SURPRISE':
      return { ...state, surpriseActive: null };

    case 'REQUEUE_UNSOLD': {
      const nextResults = { ...state.playerResults };
      const reQueued = [];
      for (const [pid, res] of Object.entries(nextResults)) {
        if (res.status === 'unsold') {
          delete nextResults[pid];
          reQueued.push(pid);
        }
      }
      if (reQueued.length === 0) return state;
      return {
        ...state,
        playerResults: nextResults,
        currentPlayerId: reQueued[0],
        currentBid: null,
        currentBidsLog: [],
        lastSaleBanner: null,
        auctionEnded: false,
        timerSeconds: state.rules.countdownSeconds,
        timerRunning: true,
        screen: 'auction',
        commentary: `Accelerated Round! ${reQueued.length} unsold players return under the hammer!`
      };
    }

    case 'ADD_CHAT_MESSAGE': {
      const msg = {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        sender: action.sender,
        teamId: action.teamId || null,
        isHost: Boolean(action.isHost),
        isVoice: Boolean(action.isVoice),
        text: action.text.slice(0, 240),
        ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      return {
        ...state,
        chatMessages: [...state.chatMessages, msg].slice(-60)
      };
    }

    case 'PROPOSE_TRADE': {
      if (!state.auctionEnded) return state; // Strictly post-auction!
      const trade = { id: `tr_${Date.now()}`, ...action.payload, status: 'pending', ts: Date.now() };
      return { ...state, trades: [trade, ...state.trades] };
    }

    case 'RESOLVE_TRADE': {
      if (!state.auctionEnded) return state;
      const { tradeId, accept } = action;
      const trade = state.trades.find((t) => t.id === tradeId);
      if (!trade || trade.status !== 'pending') return state;

      if (!accept) {
        return { ...state, trades: state.trades.map((t) => (t.id === tradeId ? { ...t, status: 'rejected' } : t)) };
      }

      const fromTeam = state.teams[trade.fromTeamId];
      const toTeam = state.teams[trade.toTeamId];
      const offeredPlayer = PLAYER_MAP[trade.offeredPlayerId];
      const requestedPlayer = trade.requestedPlayerId ? PLAYER_MAP[trade.requestedPlayerId] : null;
      const cashLakhs = Number(trade.cashFromToToLakhs) || 0;

      if (!fromTeam.playerIds.includes(offeredPlayer?.id)) return state;
      if (requestedPlayer && !toTeam.playerIds.includes(requestedPlayer.id)) return state;

      const newFromPurse = fromTeam.purseLakhs - cashLakhs;
      const newToPurse = toTeam.purseLakhs + cashLakhs;
      if (newFromPurse < 0 || newToPurse < 0) return state;

      const fromPlayerIds = fromTeam.playerIds.filter((id) => id !== offeredPlayer.id);
      const toPlayerIds = requestedPlayer ? toTeam.playerIds.filter((id) => id !== requestedPlayer.id) : [...toTeam.playerIds];
      toPlayerIds.push(offeredPlayer.id);
      if (requestedPlayer) fromPlayerIds.push(requestedPlayer.id);

      if (fromPlayerIds.length > state.rules.maxSquadSize || toPlayerIds.length > state.rules.maxSquadSize) return state;
      const fromOs = fromPlayerIds.filter((id) => PLAYER_MAP[id]?.isOverseas).length;
      const toOs = toPlayerIds.filter((id) => PLAYER_MAP[id]?.isOverseas).length;
      if (fromOs > state.rules.overseasLimit || toOs > state.rules.overseasLimit) return state;

      const summary = `${fromTeam.teamId} traded ${offeredPlayer.name} to ${toTeam.teamId}${requestedPlayer ? ` for ${requestedPlayer.name}` : ''}${cashLakhs ? ` + ${formatCurrency(Math.abs(cashLakhs))}` : ''}.`;
      const line = generateCommentary('trade', { summary });

      const nextResults = { ...state.playerResults };
      if (nextResults[offeredPlayer.id]) nextResults[offeredPlayer.id] = { ...nextResults[offeredPlayer.id], teamId: toTeam.teamId };
      if (requestedPlayer && nextResults[requestedPlayer.id]) nextResults[requestedPlayer.id] = { ...nextResults[requestedPlayer.id], teamId: fromTeam.teamId };

      return {
        ...state,
        teams: {
          ...state.teams,
          [trade.fromTeamId]: { ...fromTeam, purseLakhs: newFromPurse, spentLakhs: fromTeam.spentLakhs + cashLakhs, playerIds: fromPlayerIds },
          [trade.toTeamId]: { ...toTeam, purseLakhs: newToPurse, spentLakhs: Math.max(0, toTeam.spentLakhs - cashLakhs), playerIds: toPlayerIds }
        },
        playerResults: nextResults,
        trades: state.trades.map((t) => (t.id === tradeId ? { ...t, status: 'accepted' } : t)),
        lastSaleBanner: { type: 'trade', summary, ts: Date.now() },
        commentary: line,
        commentaryFeed: pushCommentary(state.commentaryFeed, line)
      };
    }

    case 'HYDRATE_SESSION':
      return normalizeSessionState(action.state, state, action.preserveTimer);

    case 'RESET_ALL': {
      localStorage.removeItem(STORAGE_KEY);
      return buildFreshState(DEFAULT_RULES);
    }

    default:
      return state;
  }
}

export function AuctionProvider({ children }) {
  const [savedExists, setSavedExists] = useState(() => Boolean(loadSavedState()));
  const [state, dispatch] = useReducer(auctionReducer, undefined, () => {
    const saved = loadSavedState();
    if (saved) {
      const fallback = buildFreshState({ ...DEFAULT_RULES, ...(saved.rules || {}) }, saved.inviteCode);
      return {
        ...normalizeSessionState(saved, fallback),
        screen: 'welcome',
        timerRunning: false,
        lastSaleBanner: null,
        surpriseActive: null
      };
    }
    return buildFreshState(DEFAULT_RULES);
  });
  const [roomSession, setRoomSession] = useState(null);
  const roomSessionRef = useRef(null);
  const stateRef = useRef(state);
  const lastPublishedStateRef = useRef(null);
  const teamClaimPendingRef = useRef(false);
  stateRef.current = state;

  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [voiceAnnouncer, setVoiceAnnouncer] = useState(false);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  const autoNextRef = useRef(null);

  const updateRoomSession = (session) => {
    roomSessionRef.current = session;
    setRoomSession(session);
    lastPublishedStateRef.current = null;
  };

  const speakLine = (text) => {
    if (!voiceAnnouncer || muted || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.06;
      u.volume = Math.max(0.1, volume);
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore synthesis errors
    }
  };

  const showToast = (message, tone = 'info') => {
    setToast({ message, tone, id: Date.now() });
    setTimeout(() => {
      setToast((curr) => (curr && Date.now() - curr.id >= 2900 ? null : curr));
    }, 3000);
  };

  useEffect(() => {
    try {
      const hasProgress = state.participants.length > 0 || Object.keys(state.playerResults).length > 0 || state.screen !== 'welcome';
      if (hasProgress) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastSaleBanner: null, surpriseActive: null, timerRunning: false }));
        setSavedExists(true);
      }
    } catch {
      // Ignore quota
    }
  }, [state]);

  useEffect(() => {
    if (state.waitingForTeams && areAllTeamsSelected(state.participants)) {
      if (roomSession && !roomSession.isHost) return;
      audioEngine.playHammer();
      dispatch({ type: 'START_AUCTION' });
    }
  }, [state.waitingForTeams, state.participants, roomSession]);

  useEffect(() => {
    if (!roomSession) return undefined;
    let active = true;
    let unsubscribe = () => {};

    subscribeAuctionRoom(roomSession.inviteCode, (room) => {
      if (!room) {
        showToast('This auction room is no longer available.', 'error');
        return;
      }

      const participants = Object.values(room.participants || {}).sort(
        (a, b) => TEAMS.findIndex((team) => team.id === a.teamId) - TEAMS.findIndex((team) => team.id === b.teamId)
      );
      const ownParticipant = participants.find((participant) => participant.uid === roomSession.uid);
      const isHost = room.hostUid === roomSession.uid;
      setRoomSession((current) => {
        if (!current || current.inviteCode !== roomSession.inviteCode) return current;
        if (current.hostUid === room.hostUid && current.isHost === isHost && current.teamId === (ownParticipant?.teamId || null)) {
          return current;
        }
        const updated = { ...current, hostUid: room.hostUid, isHost, teamId: ownParticipant?.teamId || null };
        roomSessionRef.current = updated;
        return updated;
      });

      if (room.state) {
        dispatch({
          type: 'HYDRATE_SESSION',
          preserveTimer: true,
          state: {
            ...room.state,
            participants,
            myTeamId: ownParticipant?.teamId || null,
            isHost
          }
        });
      }
    }, (error) => {
      showToast(`Auction sync failed: ${error.message}`, 'error');
    }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((error) => {
      showToast(`Could not connect to auction: ${error.message}`, 'error');
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [roomSession?.inviteCode, roomSession?.uid]);

  useEffect(() => {
    if (!roomSession?.isHost || state.inviteCode !== roomSession.inviteCode) return;
    const sharedState = { ...state, myTeamId: null, isHost: false };
    const { timerSeconds, timerRunning, ...stateWithoutTimer } = sharedState;
    if (!lastPublishedStateRef.current || lastPublishedStateRef.current.inviteCode !== roomSession.inviteCode) {
      lastPublishedStateRef.current = { inviteCode: roomSession.inviteCode, state: null, timer: null };
    }

    const stateSerialized = JSON.stringify(stateWithoutTimer);
    if (stateSerialized !== lastPublishedStateRef.current.state) {
      lastPublishedStateRef.current.state = stateSerialized;
      publishAuctionState(roomSession.inviteCode, stateWithoutTimer).catch((error) => {
        lastPublishedStateRef.current.state = null;
        showToast(`Could not sync auction state: ${error.message}`, 'error');
      });
    }

    const timer = { timerSeconds, timerRunning };
    const timerSerialized = JSON.stringify(timer);
    if (timerSerialized !== lastPublishedStateRef.current.timer) {
      lastPublishedStateRef.current.timer = timerSerialized;
      publishAuctionTimer(roomSession.inviteCode, state).catch((error) => {
        lastPublishedStateRef.current.timer = null;
        showToast(`Could not sync auction timer: ${error.message}`, 'error');
      });
    }
  }, [state, roomSession]);

  useEffect(() => {
    if (!roomSession?.isHost) return undefined;
    let active = true;
    let unsubscribe = () => {};

    subscribeAuctionCommands(roomSession.inviteCode, async (commandId, command) => {
      const currentRoom = roomSessionRef.current;
      const currentState = stateRef.current;
      const participant = currentState.participants.find((entry) => entry.uid === command?.uid);
      if (active && currentRoom?.isHost && participant) {
        if (command.type === 'PLACE_BID' && command.teamId === participant.teamId) {
          dispatch({
            type: 'PLACE_BID',
            teamId: participant.teamId,
            participantName: participant.name,
            amountLakhs: Number(command.amountLakhs),
            remoteUid: participant.uid
          });
        } else if (command.type === 'ADD_CHAT_MESSAGE') {
          const text = typeof command.text === 'string' ? command.text.trim().slice(0, 240) : '';
          if (text) {
            dispatch({
              type: 'ADD_CHAT_MESSAGE',
              sender: participant.name,
              teamId: participant.teamId,
              text,
              isVoice: Boolean(command.isVoice),
              isHost: false
            });
          }
        } else if (command.type === 'RESOLVE_RTM' && currentState.rtmPrompt?.rtmTeamId === participant.teamId) {
          dispatch({ type: 'RESOLVE_RTM', useRTM: Boolean(command.useRTM) });
        } else if (command.type === 'PROPOSE_TRADE' && command.payload?.fromTeamId === participant.teamId) {
          dispatch({ type: 'PROPOSE_TRADE', payload: command.payload });
        } else if (command.type === 'RESOLVE_TRADE') {
          const trade = currentState.trades.find((entry) => entry.id === command.tradeId);
          if (trade && [trade.fromTeamId, trade.toTeamId].includes(participant.teamId)) {
            dispatch({ type: 'RESOLVE_TRADE', tradeId: command.tradeId, accept: Boolean(command.accept) });
          }
        }
      }

      try {
        await removeAuctionCommand(roomSession.inviteCode, commandId);
      } catch (error) {
        showToast(`Could not acknowledge auction action: ${error.message}`, 'error');
      }
    }, (error) => {
      showToast(`Auction actions failed: ${error.message}`, 'error');
    }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((error) => {
      showToast(`Could not receive auction actions: ${error.message}`, 'error');
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [roomSession?.inviteCode, roomSession?.uid, roomSession?.isHost]);

  // Continuous 10-second countdown (no pause/resume!)
  useEffect(() => {
    clearInterval(timerRef.current);
    if (roomSession && !roomSession.isHost) return undefined;
    if (state.screen === 'auction' && !state.auctionEnded && state.timerRunning && !state.rtmPrompt && !state.lastSaleBanner) {
      timerRef.current = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [state.screen, state.auctionEnded, state.timerRunning, state.rtmPrompt, state.lastSaleBanner, roomSession]);

  const prevTimerRef = useRef(state.timerSeconds);
  useEffect(() => {
    if ((!roomSession || roomSession.isHost) && state.screen === 'auction' && !state.auctionEnded && state.timerRunning && !state.rtmPrompt && !state.lastSaleBanner) {
      if (state.timerSeconds !== prevTimerRef.current) {
        if (state.timerSeconds <= 3 && state.timerSeconds > 0) {
          audioEngine.playTick(true);
          if (state.currentBid) {
            speakLine(state.timerSeconds === 3 ? 'Going once' : state.timerSeconds === 2 ? 'Going twice' : 'Final call');
          }
        } else if (state.timerSeconds > 3) {
          audioEngine.playTick(false);
        }
        if (state.timerSeconds === 0) {
          dispatch({ type: 'RESOLVE_LOT' });
        }
      }
    }
    prevTimerRef.current = state.timerSeconds;
  }, [state.timerSeconds, state.screen, state.auctionEnded, state.timerRunning, state.rtmPrompt, state.lastSaleBanner, roomSession]);

  useEffect(() => {
    clearTimeout(autoNextRef.current);
    if (state.rtmPrompt) {
      audioEngine.playRTM();
      speakLine(`Right to Match opportunity for ${TEAM_MAP[state.rtmPrompt.rtmTeamId]?.name}`);
      return;
    }
    if (state.lastSaleBanner?.type === 'sold') {
      const p = PLAYER_MAP[state.lastSaleBanner.playerId];
      const t = TEAM_MAP[state.lastSaleBanner.teamId];
      audioEngine.playSold(state.lastSaleBanner.teamId);
      speakLine(`Sold! ${p?.name} to ${t?.name} for ${formatCurrency(state.lastSaleBanner.amountLakhs)}`);
      if (!roomSession || roomSession.isHost) {
        autoNextRef.current = setTimeout(() => dispatch({ type: 'NEXT_PLAYER' }), state.rules.autoNextDelayMs || 2800);
      }
    } else if (state.lastSaleBanner?.type === 'unsold') {
      const p = PLAYER_MAP[state.lastSaleBanner.playerId];
      audioEngine.playUnsold();
      speakLine(`${p?.name} goes unsold`);
      if (!roomSession || roomSession.isHost) {
        autoNextRef.current = setTimeout(() => dispatch({ type: 'NEXT_PLAYER' }), 2100);
      }
    } else if (state.lastSaleBanner?.type === 'trade') {
      audioEngine.playTrade();
      if (!roomSession || roomSession.isHost) {
        autoNextRef.current = setTimeout(() => dispatch({ type: 'CLEAR_BANNER' }), 2400);
      }
    }
    return () => clearTimeout(autoNextRef.current);
  }, [state.lastSaleBanner, state.rtmPrompt, state.rules.autoNextDelayMs, roomSession]);

  useEffect(() => {
    if (!state.surpriseActive || (roomSession && !roomSession.isHost)) return;
    audioEngine.playSurprise();
    const t = setTimeout(() => dispatch({ type: 'CLEAR_SURPRISE' }), 2300);
    return () => clearTimeout(t);
  }, [state.surpriseActive, roomSession]);

  // Smart AI rival bidding loop (does NOT reset on every 1s timerSeconds tick!)
  useEffect(() => {
    if (
      state.screen !== 'auction' ||
      roomSession ||
      state.auctionEnded ||
      !state.timerRunning ||
      state.lastSaleBanner ||
      !state.aiRivalsEnabled ||
      !state.currentPlayerId
    ) {
      return;
    }
    const player = PLAYER_MAP[state.currentPlayerId];
    if (!player) return;

    const maxValuation = Math.round(
      player.basePrice * (player.rating >= 93 ? 8.5 : player.rating >= 88 ? 6 : player.rating >= 83 ? 4 : 2.5)
    );
    const nextMin = getMinimumNextBid(state.currentBid?.amountLakhs || 0, player.basePrice, Boolean(state.currentBid));
    if (nextMin > maxValuation) return;

    // If another AI team is already leading, only counter-bid ~45% of the time (and cap at 5x base) so players can also sell naturally
    if (state.currentBid && state.currentBid.teamId !== state.myTeamId) {
      if (state.currentBid.amountLakhs > player.basePrice * 4.5 || Math.random() > 0.45) {
        return;
      }
    }

    const delay = state.currentBid ? 1200 + Math.floor(Math.random() * 1400) : 1500 + Math.floor(Math.random() * 1200);
    const t = setTimeout(() => {
      const candidates = Object.values(state.teams).filter((ts) => {
        if (!ts.isActive || ts.teamId === state.myTeamId || ts.teamId === state.currentBid?.teamId) return false;
        return canTeamBuyPlayer(ts, player, nextMin, state.rules).ok && ts.purseLakhs >= nextMin + 400;
      });
      if (candidates.length === 0) return;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      audioEngine.playBid();
      dispatch({ type: 'PLACE_BID', teamId: chosen.teamId, amountLakhs: nextMin, participantName: chosen.ownerName, isAI: true });
    }, delay);

    return () => clearTimeout(t);
  }, [
    state.screen,
    state.auctionEnded,
    state.timerRunning,
    state.lastSaleBanner,
    state.aiRivalsEnabled,
    state.currentPlayerId,
    state.currentBid,
    state.myTeamId,
    roomSession
  ]);

  const actions = useMemo(() => ({
    setScreen: (screen) => {
      if (roomSession && screen === 'welcome') {
        showToast('Leave this page open while the shared auction is running.', 'info');
        return;
      }
      if (screen === 'welcome') updateInviteUrl(null);
      dispatch({ type: 'SET_SCREEN', screen });
    },
    newAuction: async () => {
      audioEngine.playHammer();
      if (!isRealtimeConfigured()) {
        updateRoomSession(null);
        const inviteCode = generateInviteCode();
        updateInviteUrl(inviteCode);
        dispatch({ type: 'NEW_AUCTION', inviteCode, aiRivalsEnabled: false });
        showToast('Local auction started. Configure Firebase to invite teams across devices.', 'info');
        return;
      }

      const inviteCode = generateInviteCode();
      const initialState = buildFreshState(state.rules, inviteCode);
      initialState.screen = 'teams';
      initialState.aiRivalsEnabled = false;
      try {
        const room = await createAuctionRoom(inviteCode, { ...initialState, isHost: false });
        updateRoomSession(room);
        updateInviteUrl(inviteCode);
        dispatch({ type: 'NEW_AUCTION', inviteCode, aiRivalsEnabled: false, isHost: true });
      } catch (error) {
        updateRoomSession(null);
        showToast(`Could not create shared auction: ${error.message}`, 'error');
      }
    },
    startSoloMode: () => {
      updateRoomSession(null);
      updateInviteUrl(null);
      audioEngine.playHammer();
      dispatch({ type: 'NEW_AUCTION', aiRivalsEnabled: true });
      showToast('Single Player vs 9 AI Franchises ready! Pick your team.', 'gold');
    },
    resumeAuction: () => {
      updateRoomSession(null);
      const saved = loadSavedState();
      if (!saved) {
        showToast('No saved auction found in this browser.', 'error');
        return;
      }
      updateInviteUrl(saved.inviteCode);
      dispatch({ type: 'HYDRATE_SESSION', state: saved });
      if (saved.auctionEnded) dispatch({ type: 'SET_SCREEN', screen: 'results' });
      else if (Array.isArray(saved.participants) && saved.participants.length > 0 && saved.myTeamId) dispatch({ type: 'SET_SCREEN', screen: 'auction' });
      else dispatch({ type: 'SET_SCREEN', screen: 'teams' });
      showToast('Previous auction resumed!', 'gold');
    },
    joinByCode: (code) => {
      const clean = (code || '').trim().toUpperCase();
      if (!/^IPL27-(?:[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{5}|[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8})$/.test(clean)) {
        showToast('Enter a valid invitation code.', 'error');
        return false;
      }

      if (isRealtimeConfigured()) {
        updateInviteUrl(clean);
        joinAuctionRoom(clean).then((room) => {
          const participants = Object.values(room.room.participants || {});
          updateRoomSession(room);
          dispatch({
            type: 'HYDRATE_SESSION',
            preserveTimer: true,
            state: {
              ...room.room.state,
              participants,
              myTeamId: room.teamId,
              isHost: room.isHost
            }
          });
          showToast(`Joined shared auction ${clean}. Select your franchise.`, 'gold');
        }).catch((error) => {
          showToast(error.message, 'error');
        });
        return true;
      }

      const saved = loadSavedState();
      if (saved && saved.inviteCode.toUpperCase() === clean) {
        updateRoomSession(null);
        updateInviteUrl(clean);
        dispatch({ type: 'HYDRATE_SESSION', state: saved });
        dispatch({ type: 'SET_SCREEN', screen: saved.auctionEnded ? 'results' : Array.isArray(saved.participants) && saved.participants.length > 0 ? 'auction' : 'teams' });
        showToast(`Joined local session ${clean}!`, 'gold');
        return true;
      }
      updateRoomSession(null);
      updateInviteUrl(clean);
      dispatch({ type: 'NEW_AUCTION', inviteCode: clean });
      showToast(`Opened local copy for ${clean}. Configure Firebase to join a shared auction.`, 'info');
      return true;
    },
    updateRules: (rules) => {
      if (roomSession && !roomSession.isHost) return;
      dispatch({ type: 'UPDATE_RULES', rules });
      showToast('Auction rules updated!', 'gold');
    },
    setHostConfig: (cfg) => {
      if (roomSession && !roomSession.isHost && Object.prototype.hasOwnProperty.call(cfg, 'isHost')) return;
      dispatch({ type: 'SET_HOST_CONFIG', ...cfg });
    },
    selectDeviceTeam: async (teamId, ownerName) => {
      const activeRoom = roomSessionRef.current;
      if (!activeRoom) {
        dispatch({ type: 'SELECT_DEVICE_TEAM', teamId, ownerName });
        return;
      }
      if (!TEAM_MAP[teamId]) {
        showToast('Choose a valid franchise.', 'error');
        return;
      }
      if (state.screen !== 'teams') {
        showToast('Team selection is closed because the auction has started.', 'error');
        return;
      }
      if (teamClaimPendingRef.current) return;
      teamClaimPendingRef.current = true;
      try {
        const participants = await claimAuctionTeam(activeRoom.inviteCode, teamId, (ownerName || '').trim() || `${teamId} Owner`);
        const updatedRoom = { ...activeRoom, teamId };
        updateRoomSession(updatedRoom);
        dispatch({ type: 'SET_PARTICIPANTS', participants, myTeamId: teamId });
      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        teamClaimPendingRef.current = false;
      }
    },
    setMyTeam: (teamId) => actions.selectDeviceTeam(teamId, ''),
    setParticipants: (participants) => dispatch({ type: 'SET_PARTICIPANTS', participants }),
    startAuction: () => {
      if (roomSession && !roomSession.isHost) {
        showToast('Only the auction host can start the auction.', 'error');
        return;
      }
      if (state.participants.length === 0 || (!state.myTeamId && !roomSession)) {
        showToast('Please select your franchise first!', 'error');
        return;
      }
      if (!areAllTeamsSelected(state.participants)) {
        dispatch({ type: 'WAIT_FOR_TEAMS' });
        showToast(`Waiting for all ${TEAMS.length} franchises to select a team.`, 'info');
        return;
      }
      audioEngine.playHammer();
      dispatch({ type: 'START_AUCTION' });
    },
    placeBid: (amountLakhs) => {
      const teamId = state.myTeamId;
      if (!teamId) {
        showToast('No team selected!', 'error');
        return false;
      }
      const player = PLAYER_MAP[state.currentPlayerId];
      const teamState = state.teams[teamId];
      if (!player || !teamState) return false;
      const check = canTeamBuyPlayer(teamState, player, amountLakhs, state.rules);
      if (!check.ok) {
        showToast(check.reason, 'error');
        return false;
      }
      const minBid = getMinimumNextBid(state.currentBid?.amountLakhs || 0, player.basePrice, Boolean(state.currentBid));
      if (state.currentBid && amountLakhs < minBid) {
        showToast(`Minimum next bid is ${formatCurrency(minBid)}.`, 'error');
        return false;
      }
      if (!state.currentBid && amountLakhs < player.basePrice) {
        showToast(`Opening bid must be at least ${formatCurrency(player.basePrice)}.`, 'error');
        return false;
      }
      const activeRoom = roomSessionRef.current;
      if (activeRoom && !activeRoom.isHost) {
        sendAuctionCommand(activeRoom.inviteCode, activeRoom.uid, { type: 'PLACE_BID', teamId, amountLakhs })
          .then(() => showToast('Bid sent to the auction host.', 'info'))
          .catch((error) => showToast(`Bid could not be sent: ${error.message}`, 'error'));
        return true;
      }
      audioEngine.playBid();
      dispatch({ type: 'PLACE_BID', teamId, amountLakhs, participantName: teamState.ownerName });
      speakLine(`${teamId} bids ${formatCurrency(amountLakhs)}`);
      return true;
    },
    sellNow: () => {
      if (!roomSession || roomSession.isHost) dispatch({ type: 'RESOLVE_LOT' });
    },
    resolveRTM: (useRTM) => {
      const activeRoom = roomSessionRef.current;
      if (activeRoom && !activeRoom.isHost) {
        sendAuctionCommand(activeRoom.inviteCode, activeRoom.uid, { type: 'RESOLVE_RTM', teamId: state.myTeamId, useRTM })
          .catch((error) => showToast(`RTM response could not be sent: ${error.message}`, 'error'));
        return;
      }
      dispatch({ type: 'RESOLVE_RTM', useRTM });
    },
    endAuction: () => {
      if (roomSession && !roomSession.isHost) return;
      audioEngine.playHammer();
      dispatch({ type: 'END_AUCTION' });
      showToast('Auction ended! Trade Center is now unlocked.', 'gold');
    },
    advanceAfterSale: () => {
      if (!roomSession || roomSession.isHost) dispatch({ type: 'NEXT_PLAYER' });
    },
    bringPlayerToBlock: (playerId) => {
      if (!state.isHost || (roomSession && !roomSession.isHost)) {
        showToast('Only Host can summon players manually.', 'error');
        return;
      }
      dispatch({ type: 'NEXT_PLAYER', playerId });
    },
    triggerSurprise: () => {
      if (!roomSession || roomSession.isHost) dispatch({ type: 'TRIGGER_SURPRISE' });
    },
    requeueUnsold: () => {
      if (!roomSession || roomSession.isHost) dispatch({ type: 'REQUEUE_UNSOLD' });
    },
    sendChatMessage: ({ text, teamId = state.myTeamId, sender = null, isHost = false, isVoice = false }) => {
      const clean = (text || '').trim();
      if (!clean) return;
      const activeRoom = roomSessionRef.current;
      if (activeRoom && !activeRoom.isHost) {
        sendAuctionCommand(activeRoom.inviteCode, activeRoom.uid, { type: 'ADD_CHAT_MESSAGE', teamId, text: clean, isVoice })
          .then(() => {
            if (isVoice) showToast('Voice message posted to auction chat!', 'gold');
          })
          .catch((error) => showToast(`Chat message could not be sent: ${error.message}`, 'error'));
        return;
      }
      const ownerName = isHost ? state.hostName || 'HOST' : state.teams[teamId]?.ownerName || teamId || 'Spectator';
      dispatch({ type: 'ADD_CHAT_MESSAGE', sender: sender || ownerName, teamId: isHost ? null : teamId, isHost, isVoice, text: clean });
      if (isVoice) showToast('Voice message posted to auction chat!', 'gold');
    },
    proposeTrade: (payload) => {
      if (!state.auctionEnded) {
        showToast('Trades unlock after the auction concludes!', 'error');
        return;
      }
      const activeRoom = roomSessionRef.current;
      if (activeRoom && !activeRoom.isHost) {
        sendAuctionCommand(activeRoom.inviteCode, activeRoom.uid, { type: 'PROPOSE_TRADE', teamId: payload.fromTeamId, payload })
          .then(() => showToast('Trade proposal sent!', 'gold'))
          .catch((error) => showToast(`Trade proposal could not be sent: ${error.message}`, 'error'));
        return;
      }
      dispatch({ type: 'PROPOSE_TRADE', payload });
      showToast('Trade proposal sent!', 'gold');
    },
    resolveTrade: (tradeId, accept) => {
      const activeRoom = roomSessionRef.current;
      if (activeRoom && !activeRoom.isHost) {
        sendAuctionCommand(activeRoom.inviteCode, activeRoom.uid, { type: 'RESOLVE_TRADE', teamId: state.myTeamId, tradeId, accept })
          .catch((error) => showToast(`Trade response could not be sent: ${error.message}`, 'error'));
        return;
      }
      dispatch({ type: 'RESOLVE_TRADE', tradeId, accept });
      showToast(accept ? 'Trade accepted & rosters updated!' : 'Trade proposal rejected.', accept ? 'gold' : 'info');
    },
    resetAll: () => {
      updateRoomSession(null);
      updateInviteUrl(null);
      dispatch({ type: 'RESET_ALL' });
      setSavedExists(false);
      showToast('Auction data cleared.', 'info');
    },
    toggleMute: () => {
      setMuted((m) => {
        audioEngine.setMuted(!m);
        if (!m && typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
        return !m;
      });
    },
    toggleVoiceAnnouncer: () => {
      setVoiceAnnouncer((v) => {
        const next = !v;
        showToast(next ? 'Voice Auctioneer ON' : 'Voice Auctioneer OFF', 'info');
        return next;
      });
    },
    changeVolume: (v) => {
      setVolume(v);
      audioEngine.setVolume(v);
    },
    showToast
  }), [state.currentPlayerId, state.currentBid, state.teams, state.rules, state.myTeamId, state.participants, state.auctionEnded, state.isHost, state.hostName, state.screen, voiceAnnouncer, muted, volume, roomSession]);

  const stats = useMemo(() => {
    const entries = Object.entries(isRecord(state.playerResults) ? state.playerResults : {});
    const sold = entries.filter(([, r]) => r.status === 'sold');
    const unsold = entries.filter(([, r]) => r.status === 'unsold');

    let mostExpensive = null;
    let cheapest = null;
    let totalSpentLakhs = 0;

    for (const [pid, res] of sold) {
      totalSpentLakhs += res.priceLakhs;
      const p = PLAYER_MAP[pid];
      if (!p) continue;
      if (!mostExpensive || res.priceLakhs > mostExpensive.priceLakhs) mostExpensive = { player: p, ...res };
      if (!cheapest || res.priceLakhs < cheapest.priceLakhs) cheapest = { player: p, ...res };
    }

    const activeTeams = Object.values(state.teams).filter((t) => t.isActive || t.playerIds.length > 0);
    let highestSpendingTeam = null;
    let mostActiveBidder = null;
    for (const t of activeTeams) {
      if (!highestSpendingTeam || t.spentLakhs > highestSpendingTeam.spentLakhs) highestSpendingTeam = t;
      if (!mostActiveBidder || (t.bidsCount || 0) > (mostActiveBidder.bidsCount || 0)) mostActiveBidder = t;
    }

    return {
      totalPlayers: PLAYERS.length,
      soldCount: sold.length,
      unsoldCount: unsold.length,
      remainingCount: PLAYERS.length - entries.length,
      totalSpentLakhs,
      mostExpensive,
      cheapest,
      highestSpendingTeam,
      mostActiveBidder
    };
  }, [state.playerResults, state.teams]);

  return (
    <AuctionContext.Provider value={{ state, actions, stats, savedExists, muted, volume, voiceAnnouncer, toast, roomSession, realtimeConfigured: isRealtimeConfigured() }}>
      {children}
    </AuctionContext.Provider>
  );
}

export function useAuction() {
  const ctx = useContext(AuctionContext);
  if (!ctx) throw new Error('useAuction must be used inside AuctionProvider');
  return ctx;
}
