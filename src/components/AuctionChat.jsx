import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Mic, MicOff, Volume2, VolumeX, Crown } from 'lucide-react';
import { TEAM_MAP } from '../data/teams.js';
import { TeamLogo } from './TeamLogo.jsx';

const QUICK_REACTIONS = ['🔥 Big Bid!', '😂 Overpaid!', '👏 Steal!', '⚡ Bidding War!'];

export function AuctionChat({
  messages = [],
  myTeamId,
  isHost,
  voiceAnnouncer,
  onToggleVoiceAnnouncer,
  onSendMessage,
  onShowToast
}) {
  const [text, setText] = useState('');
  const [senderMode, setSenderMode] = useState(myTeamId ? 'team' : 'host');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const submit = (msgText, isVoice = false) => {
    const clean = (msgText || '').trim();
    if (!clean) return;
    onSendMessage({
      text: clean,
      teamId: senderMode === 'host' ? null : myTeamId,
      isHost: senderMode === 'host' && isHost,
      isVoice
    });
    if (!isVoice) setText('');
  };

  const toggleMicTalk = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
    if (!SpeechRecognition) {
      if (onShowToast) onShowToast('Mic Talk needs Chrome/Edge Speech Recognition support.', 'error');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onstart = () => setListening(true);
      rec.onend = () => setListening(false);
      rec.onerror = () => {
        setListening(false);
        if (onShowToast) onShowToast('Microphone permission denied or unavailable.', 'error');
      };
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          submit(transcript, true);
        }
      };
      recognitionRef.current = rec;
      rec.start();
    } catch {
      setListening(false);
      if (onShowToast) onShowToast('Could not start microphone talk.', 'error');
    }
  };

  return (
    <div className="glass-panel flex flex-col rounded-2xl p-2 sm:p-3">
      {/* Header */}
      <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-slate-800/80 pb-1.5">
        <div className="flex items-center gap-1.5">
          <MessageSquare className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-display text-sm font-extrabold uppercase tracking-wide text-white sm:text-base">War Room Chat</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleVoiceAnnouncer}
            title="Toggle Spoken Voice Auctioneer"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[9px] font-bold transition sm:py-1 sm:text-[10px] ${
              voiceAnnouncer
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            {voiceAnnouncer ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
            Voice
          </button>
          <button
            type="button"
            onClick={toggleMicTalk}
            title="Audio Talk (Speak into Chat)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[9px] font-bold transition sm:py-1 sm:text-[10px] ${
              listening
                ? 'animate-pulse border-rose-400 bg-rose-500/25 text-rose-200'
                : 'border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-400/60'
            }`}
          >
            {listening ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
            {listening ? 'Listening...' : 'Talk'}
          </button>
        </div>
      </div>

      {/* Compact Messages feed so Player + Bid stays visible above on smartphones */}
      <div className="mb-1.5 max-h-24 min-h-[64px] flex-1 space-y-1 overflow-y-auto pr-1 sm:max-h-44 sm:min-h-[100px]">
        {messages.map((m) => {
          const team = m.teamId ? TEAM_MAP[m.teamId] : null;
          return (
            <div
              key={m.id}
              className={`rounded-xl px-2.5 py-1.5 text-[11px] ${
                m.isHost
                  ? 'border border-amber-400/35 bg-amber-500/10'
                  : 'border border-slate-800 bg-slate-950/65'
              }`}
            >
              <div className="mb-0.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {team ? <TeamLogo teamId={team.id} size={15} /> : m.isHost ? <Crown className="h-3 w-3 text-amber-400" /> : null}
                  <span className="font-bold text-slate-200" style={team ? { color: team.accent } : undefined}>
                    {team ? `${team.shortName} · ${m.sender}` : m.sender}
                  </span>
                  {m.isVoice && (
                    <span className="rounded bg-sky-500/20 px-1 text-[8px] font-bold uppercase text-sky-300">
                      Mic
                    </span>
                  )}
                </div>
                <span className="font-mono text-[9px] text-slate-500">{m.ts}</span>
              </div>
              <p className="leading-snug text-slate-300">{m.text}</p>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Quick Reactions (horizontal scroll on mobile to save height) */}
      <div className="mb-1.5 flex gap-1 overflow-x-auto pb-0.5">
        {QUICK_REACTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => submit(q)}
            className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 text-[9px] font-semibold text-slate-300 transition hover:border-amber-400/60 hover:text-amber-300 sm:text-[10px]"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Host/Team sender toggle (only if Host mode active) */}
      {isHost && (
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px]">
          <span className="text-slate-400">Send as:</span>
          {myTeamId && (
            <button
              type="button"
              onClick={() => setSenderMode('team')}
              className={`rounded-md px-2 py-0.5 font-bold ${senderMode === 'team' ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              {myTeamId}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSenderMode('host')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-bold ${senderMode === 'host' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
          >
            <Crown className="h-2.5 w-2.5" /> Host
          </button>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
        className="flex gap-1.5"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message all teams..."
          className="flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-3 py-1.5 text-white transition hover:bg-sky-400 disabled:opacity-40"
          title="Send message"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
      <p className="mt-1.5 text-[9px] text-slate-500">
        Audio Talk uses browser speech-to-chat + spoken announcer (no backend voice server needed).
      </p>
    </div>
  );
}
