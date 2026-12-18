import { useState, useEffect } from 'react';
import { Copy, QrCode, Share2, Smartphone, Check } from 'lucide-react';
import { Language } from '../types/marketplace';
import { TRANSLATIONS } from '../i18n/translations';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PwaShareModalProps {
  language: Language;
  onClose: () => void;
  referralCode?: string;
}

export function PwaShareModal({
  language,
  onClose,
  referralCode,
}: PwaShareModalProps) {
  const t = TRANSLATIONS[language];
  const [copied, setCopied] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    null
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  const appUrl = window.location.href;

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  const handleCopyLink = () => {
    const textToShare = referralCode
      ? `${appUrl}?ref=${referralCode}`
      : appUrl;
    navigator.clipboard.writeText(textToShare);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareText = encodeURIComponent(
    'Book verified Indian wedding DJs, caterers, tent houses, makeup artists and event crew on EventSaathi! Har Event Ka Apna Saathi.'
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-200 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-[#0A1628]">
              {t.shareAppBtn} & PWA
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* PWA Install Section */}
        {!isInstalled && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0A1628]">
              <Smartphone className="w-4 h-4 text-[#2563EB]" />
              Install EventSaathi App (PWA)
            </div>
            <p className="text-xs text-slate-600">
              Install EventSaathi on your Android mobile, tablet, or desktop home screen for instant offline access and native app performance.
            </p>
            {deferredPrompt ? (
              <button
                type="button"
                onClick={handleInstall}
                className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Install to Home Screen
              </button>
            ) : isIOS ? (
              <div className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 space-y-1">
                <strong>iOS Safari Instructions:</strong>
                <div>1. Tap the <strong>Share</strong> button in Safari.</div>
                <div>2. Scroll down and tap <strong>Add to Home Screen</strong>.</div>
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                (Or use browser menu <strong>"Install App"</strong> or <strong>"Add to Home Screen"</strong>)
              </div>
            )}
          </div>
        )}

        {/* Share Links */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Share via Social & Messaging
          </label>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`https://api.whatsapp.com/send?text=${shareText}%20${encodeURIComponent(appUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1.5"
            >
              WhatsApp
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(appUrl)}&text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1.5"
            >
              Telegram
            </a>
          </div>
        </div>

        {/* Copy Link & Referral Code */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Copy Public App Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={appUrl}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-4 py-2 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {referralCode && (
            <div className="pt-2 text-xs text-slate-500">
              {t.referralCodeLabel}: <strong className="font-mono text-[#0A1628]">{referralCode}</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
