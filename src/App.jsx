import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gavel, Home, Users, Trophy, BookOpen } from 'lucide-react';
import { AuctionProvider, useAuction } from './context/AuctionContext.jsx';
import { WelcomeScreen } from './components/WelcomeScreen.jsx';
import { TeamSelection } from './components/TeamSelection.jsx';
import { AuctionRoom } from './components/AuctionRoom.jsx';
import { AuctionResults } from './components/AuctionResults.jsx';
import { TradeCenter } from './components/TradeCenter.jsx';
import { WhatsAppShare } from './components/WhatsAppShare.jsx';
import { Settings } from './components/Settings.jsx';
import { PlayerDatabaseModal } from './components/PlayerDatabaseModal.jsx';
import { AuctionReplay } from './components/AuctionReplay.jsx';
import { IPLRulesModal } from './components/IPLRulesModal.jsx';
import { CelebrationOverlays } from './components/CelebrationEffects.jsx';
import { AudioControls } from './components/AudioControls.jsx';

function StadiumBackdrop() {
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${6 + (i * 88) / 12}%`,
        dur: `${10 + (i % 5) * 2.4}s`,
        delay: `${(i % 6) * 1.4}s`,
        size: i % 3 === 0 ? 4 : 2.5,
        color: i % 2 === 0 ? 'rgba(250, 204, 21, 0.55)' : 'rgba(56, 189, 248, 0.5)'
      })),
    []
  );

  return (
    <div className="stadium-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="beam-left absolute -left-24 -top-24 h-[75vh] w-[42vw]"
        style={{
          background: 'linear-gradient(180deg, rgba(254, 240, 138, 0.22) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 100%)',
          clipPath: 'polygon(15% 0%, 40% 0%, 100% 100%, 0% 100%)'
        }}
      />
      <div
        className="beam-right absolute -right-24 -top-24 h-[75vh] w-[42vw]"
        style={{
          background: 'linear-gradient(180deg, rgba(125, 211, 252, 0.2) 0%, rgba(245, 158, 11, 0.08) 45%, transparent 100%)',
          clipPath: 'polygon(60% 0%, 85% 0%, 100% 100%, 0% 100%)'
        }}
      />
      <div className="broadcast-grid absolute inset-x-0 bottom-0 h-[45vh] opacity-35" />
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle-dot absolute -bottom-4 rounded-full"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            '--dur': p.dur,
            '--delay': p.delay
          }}
        />
      ))}
    </div>
  );
}

function AuctionAppShell() {
  const { state, actions, stats, savedExists, muted, volume, voiceAnnouncer, toast, roomSession, realtimeConfigured } = useAuction();
  const [modal, setModal] = useState(null); // 'pool' | 'trade' | 'replay' | 'share' | 'settings' | 'rules' | null

  return (
    <div className="relative min-h-screen text-slate-100">
      <StadiumBackdrop />

      {state.screen !== 'welcome' && (
        <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-[#040711]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
            <button
              type="button"
              onClick={() => actions.setScreen('welcome')}
              className="flex items-center gap-2 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg">
                <Gavel className="h-5 w-5" />
              </div>
              <div className="leading-none">
                <div className="font-display text-lg font-extrabold uppercase tracking-wider text-white sm:text-xl">
                  IPL Auction <span className="text-amber-400">2027</span>
                </div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                  {state.inviteCode}{state.myTeamId ? ` • ${state.myTeamId}` : ''}
                </div>
              </div>
            </button>

            <nav className="hidden items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1 md:flex">
              {[
                { id: 'welcome', label: 'Home', icon: Home },
                { id: 'teams', label: 'Teams', icon: Users },
                { id: 'auction', label: 'Live Room', icon: Gavel },
                { id: 'results', label: 'Results', icon: Trophy }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => actions.setScreen(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    state.screen === id
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setModal('rules')}
                className="hidden h-9 items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 text-xs font-semibold text-amber-300 transition hover:border-amber-400/60 sm:inline-flex"
              >
                <BookOpen className="h-3.5 w-3.5" /> IPL Rules
              </button>
              <AudioControls
                muted={muted}
                volume={volume}
                onToggleMute={actions.toggleMute}
                onVolumeChange={actions.changeVolume}
              />
            </div>
          </div>
        </header>
      )}

      <main className={state.screen !== 'welcome' ? 'pb-16 md:pb-0' : ''}>
        <AnimatePresence mode="wait">
          {state.screen === 'welcome' && (
            <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <WelcomeScreen
                savedExists={savedExists}
                inviteCode={state.inviteCode}
                onStartNew={actions.newAuction}
                onStartSolo={actions.startSoloMode}
                onResume={actions.resumeAuction}
                onJoinCode={actions.joinByCode}
                onOpenRules={() => setModal('rules')}
                onOpenShare={async () => {
                  if (!roomSession) await actions.newAuction();
                  setModal('share');
                }}
              />
            </motion.div>
          )}

          {state.screen === 'teams' && (
            <motion.div key="teams" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <TeamSelection
                myTeamId={state.myTeamId}
                participants={state.participants}
                waitingForTeams={state.waitingForTeams}
                isSharedRoom={Boolean(roomSession)}
                isRoomHost={Boolean(roomSession?.isHost)}
                isHost={state.isHost}
                hostName={state.hostName}
                aiRivalsEnabled={state.aiRivalsEnabled}
                rules={state.rules}
                onSelectDeviceTeam={actions.selectDeviceTeam}
                onSetHostConfig={actions.setHostConfig}
                onStartAuction={actions.startAuction}
                onBack={() => actions.setScreen('welcome')}
                onOpenRules={() => setModal('rules')}
              />
            </motion.div>
          )}

          {state.screen === 'auction' && (
            <motion.div key="auction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AuctionRoom
                state={state}
                stats={stats}
                voiceAnnouncer={voiceAnnouncer}
                actions={actions}
                onOpenPool={() => setModal('pool')}
                onOpenTrade={() => setModal('trade')}
                onOpenReplay={() => setModal('replay')}
                onOpenShare={() => setModal('share')}
                onOpenSettings={() => setModal('settings')}
              />
            </motion.div>
          )}

          {state.screen === 'results' && (
            <motion.div key="results" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <AuctionResults
                state={state}
                stats={stats}
                onBackToRoom={() => actions.setScreen('auction')}
                onRequeueUnsold={actions.requeueUnsold}
                onOpenTrade={() => setModal('trade')}
                onNewAuction={actions.newAuction}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CelebrationOverlays
        banner={state.lastSaleBanner}
        surpriseActive={state.surpriseActive}
        onSkip={() => {
          if (state.lastSaleBanner?.type === 'sold' || state.lastSaleBanner?.type === 'unsold') {
            actions.advanceAfterSale();
          }
        }}
      />

      {modal === 'pool' && (
        <PlayerDatabaseModal
          playerResults={state.playerResults}
          currentPlayerId={state.currentPlayerId}
          isHost={state.isHost}
          onBringToBlock={(pid) => actions.bringPlayerToBlock(pid)}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'trade' && state.auctionEnded && (
        <TradeCenter
          participants={state.participants}
          teamsState={state.teams}
          trades={state.trades}
          rules={state.rules}
          onProposeTrade={actions.proposeTrade}
          onResolveTrade={actions.resolveTrade}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'replay' && (
        <AuctionReplay
          playerResults={state.playerResults}
          stats={stats}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'share' && (
        <WhatsAppShare
          inviteCode={state.inviteCode}
          initialPurseLakhs={state.rules.initialPurseLakhs}
          isSharedRoom={Boolean(roomSession)}
          realtimeConfigured={realtimeConfigured}
          onClose={() => setModal(null)}
          onShowToast={actions.showToast}
        />
      )}

      {modal === 'settings' && (
        <Settings
          rules={state.rules}
          onUpdateRules={actions.updateRules}
          onResetAll={actions.resetAll}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'rules' && <IPLRulesModal onClose={() => setModal(null)} />}

      {state.screen === 'welcome' && (
        <div className="fixed right-4 top-4 z-50">
          <AudioControls
            muted={muted}
            volume={volume}
            onToggleMute={actions.toggleMute}
            onVolumeChange={actions.changeVolume}
          />
        </div>
      )}

      {state.screen !== 'welcome' && (
        <nav className="no-print fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-slate-800/90 bg-[#040711]/95 px-2 py-2 backdrop-blur-md md:hidden">
          {[
            { id: 'welcome', label: 'Home', icon: Home },
            { id: 'teams', label: 'Teams', icon: Users },
            { id: 'auction', label: 'Live', icon: Gavel },
            { id: 'results', label: 'Results', icon: Trophy }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => actions.setScreen(id)}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[10px] font-bold transition ${
                state.screen === id ? 'bg-amber-400/20 text-amber-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`fixed bottom-16 left-1/2 z-[100] -translate-x-1/2 rounded-xl border px-4 py-2.5 text-xs font-bold shadow-2xl backdrop-blur-md md:bottom-5 ${
              toast.tone === 'error'
                ? 'border-rose-500/60 bg-rose-950/90 text-rose-200'
                : toast.tone === 'gold'
                  ? 'border-amber-400/60 bg-amber-950/90 text-amber-200'
                  : 'border-sky-400/50 bg-slate-900/95 text-sky-200'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AuctionProvider>
      <AuctionAppShell />
    </AuctionProvider>
  );
}
