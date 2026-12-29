import { motion } from 'framer-motion';
import { Check, Copy, Info, MessageCircle, Share2, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { formatCurrency } from '../data/auctionRules.js';

export function WhatsAppShare({ inviteCode, initialPurseLakhs, isSharedRoom, realtimeConfigured, onClose, onShowToast }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const shareUrl = (() => {
    if (typeof window === 'undefined') return `https://ipl-auction.local/?join=${encodeURIComponent(inviteCode)}`;
    const url = new URL(window.location.href);
    url.searchParams.set('join', inviteCode);
    return url.toString();
  })();

  const message = `🏏 IPL MEGA AUCTION IS LIVE!

Join our IPL Auction Game!

🎯 Select your favourite IPL team.
💰 Starting purse: ${formatCurrency(initialPurseLakhs)}.
🔥 Compete against your friends.
🏆 Build your dream IPL squad.

Game Code: ${inviteCode}
Join here: ${shareUrl}

Let the bidding war begin!`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  const copyText = async (text, setter, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      if (onShowToast) onShowToast(`${label} copied!`, 'gold');
      setTimeout(() => setter(false), 2000);
    } catch {
      if (onShowToast) onShowToast('Copy blocked by browser permissions.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel w-full max-w-lg overflow-hidden rounded-3xl border border-emerald-400/35"
      >
        <div className="flex items-center justify-between border-b border-slate-700/70 px-5 py-4">
          <div className="flex items-center gap-2">
            <Share2 className="h-5 w-5 text-emerald-400" />
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">Invite Friends</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-rose-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* QR Code + Game ID */}
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-4 sm:flex-row">
            <div className="rounded-xl bg-white p-2.5 shadow-lg">
              <QRCodeSVG value={shareUrl} size={108} />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Invitation Code</div>
              <div className="mt-0.5 font-mono text-2xl font-extrabold tracking-wider text-amber-300">{inviteCode}</div>
              <button
                type="button"
                onClick={() => copyText(inviteCode, setCopiedCode, 'Game code')}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedCode ? 'Copied ID!' : 'Copy Game ID'}
              </button>
            </div>
          </div>

          {/* Shareable Link */}
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">Invitation Link</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-300 outline-none"
              />
              <button
                type="button"
                onClick={() => copyText(shareUrl, setCopiedLink, 'Invitation link')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-400"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedLink ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 px-5 py-3.5 font-display text-xl font-extrabold uppercase tracking-wide text-slate-950 shadow-lg transition hover:brightness-110"
          >
            <MessageCircle className="h-5 w-5 fill-current" />
            Share Auction on WhatsApp
          </a>

          <div className={`flex items-start gap-2 rounded-xl border p-3 text-[11px] leading-relaxed ${
            isSharedRoom
              ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200/90'
              : 'border-amber-400/30 bg-amber-500/10 text-amber-200/90'
          }`}>
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {isSharedRoom
                ? 'Shared auction is live. Team selections, bids, chat, and auction progress sync across participants.'
                : realtimeConfigured
                  ? 'Start a new shared auction before inviting participants. This code is not connected to a live room.'
                  : 'Firebase is not configured. This link opens a separate local copy; team selections and bids will not sync across devices.'}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
