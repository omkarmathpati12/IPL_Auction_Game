// Pure Web Audio API sound engine — zero external MP3 downloads, instant playback, near-zero memory!
import { TEAM_MAP } from '../data/teams.js';

class AuctionAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.65;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(m) {
    this.muted = Boolean(m);
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, Number(v)));
  }

  playTone(freq, duration = 0.12, type = 'sine', startOffset = 0, gainScale = 0.25) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, this.volume * gainScale), now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playBid() {
    this.playTone(540, 0.07, 'triangle', 0, 0.22);
    this.playTone(760, 0.09, 'triangle', 0.055, 0.2);
  }

  playTick(urgent = false) {
    if (urgent) {
      this.playTone(980, 0.06, 'square', 0, 0.14);
      this.playTone(1180, 0.05, 'sine', 0.07, 0.1);
    } else {
      this.playTone(680, 0.04, 'sine', 0, 0.09);
    }
  }

  playHammer() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Wooden gavel thud
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.16);
    gain.gain.setValueAtTime(Math.max(0.01, this.volume * 0.6), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
    // Crisp crack
    this.playTone(920, 0.045, 'square', 0, 0.12);
  }

  playSold(teamId) {
    this.playHammer();
    const team = TEAM_MAP[teamId];
    const notes = team?.anthemNotes || [523.25, 659.25, 783.99, 1046.5];
    const type = team?.anthemType || 'triangle';
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.55 : 0.16, type, 0.14 + idx * 0.105, 0.2);
    });
    // Subtle crowd shimmer chord
    this.playTone(notes[0] * 0.5, 0.75, 'sine', 0.2, 0.14);
  }

  playTeamAnthem(teamId) {
    const team = TEAM_MAP[teamId];
    if (!team) return;
    team.anthemNotes.forEach((n, idx) => {
      this.playTone(n, idx === team.anthemNotes.length - 1 ? 0.5 : 0.14, team.anthemType || 'triangle', idx * 0.1, 0.22);
    });
  }

  playUnsold() {
    this.playTone(320, 0.22, 'sawtooth', 0, 0.13);
    this.playTone(230, 0.36, 'sawtooth', 0.18, 0.14);
  }

  playRTM() {
    this.playTone(440, 0.12, 'triangle', 0, 0.25);
    this.playTone(587.33, 0.12, 'triangle', 0.11, 0.25);
    this.playTone(880, 0.35, 'sawtooth', 0.22, 0.18);
  }

  playTrade() {
    this.playTone(523.25, 0.12, 'sine', 0, 0.22);
    this.playTone(659.25, 0.12, 'sine', 0.1, 0.22);
    this.playTone(1046.5, 0.32, 'triangle', 0.2, 0.22);
  }

  playSurprise() {
    [220, 330, 440, 660, 880].forEach((f, i) => {
      this.playTone(f, 0.32, 'sawtooth', i * 0.08, 0.16);
    });
  }
}

export const audioEngine = new AuctionAudioEngine();
