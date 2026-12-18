/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  Download,
  Share2,
  Copy,
  Check,
  Smartphone,
  ShieldCheck,
  Gift,
  ExternalLink,
  X,
  AlertCircle,
  Cloud,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { AppSettings, Language, UserAccount } from '../types/marketplace';
import {
  GoogleDriveFile,
  listGoogleDriveFiles,
  uploadJsonToGoogleDrive,
} from '../services/googleDriveService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currentUser: UserAccount | null;
  settings: AppSettings;
  onOpenShareModal: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  language,
  currentUser,
  settings,
  onOpenShareModal,
}: SettingsModalProps) {
  const t = TRANSLATIONS[language];
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Google Drive state
  const [driveToken, setDriveToken] = useState<string>('');
  const [isDriveConnected, setIsDriveConnected] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [driveFiles, setDriveFiles] = useState<GoogleDriveFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);

  if (!isOpen) return null;

  const publicUrl = window.location.origin;
  const shareText = `EventSaathi – हर इवेंट का अपना साथी। DJ, Tent, Catering, Decoration, Photography और अन्य Event Services एक ही जगह पाएँ। अभी जुड़ें: ${publicUrl}`;
  const referralCode = currentUser?.id ? `ES-REF-${currentUser.id.toUpperCase().slice(-6)}` : 'ES-REF-UP2026';
  const referralLink = `${publicUrl}?ref=${referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(publicUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'EventSaathi - UP Event Services Marketplace',
          text: shareText,
          url: publicUrl,
        });
      } catch {
        // User cancelled or not supported
      }
    } else {
      onOpenShareModal();
    }
  };

  const handleConnectDrive = () => {
    const token = window.prompt(
      'Enter your Google OAuth Access Token for Google Drive integration (or paste test token):'
    );
    if (token) {
      setDriveToken(token.trim());
      setIsDriveConnected(true);
      fetchDriveFiles(token.trim());
    }
  };

  const fetchDriveFiles = async (token: string) => {
    setIsLoadingFiles(true);
    try {
      const files = await listGoogleDriveFiles(token);
      setDriveFiles(files);
    } catch {
      // Handle error or token expiry
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const handleBackupToDrive = async () => {
    if (!driveToken) return;
    setIsBackingUp(true);
    setBackupMessage(null);
    try {
      const backupData = {
        app: 'EventSaathi Uttar Pradesh',
        backupDate: new Date().toISOString(),
        currentUser,
        stateSnapshot: window.localStorage.getItem('eventsaathi_all_in_one_state_v2'),
      };
      const fileName = `eventsaathi_backup_${Date.now()}.json`;
      await uploadJsonToGoogleDrive(driveToken, fileName, backupData);
      setBackupMessage('Successfully backed up app data to Google Drive!');
      fetchDriveFiles(driveToken);
    } catch (err: any) {
      setBackupMessage(`Backup failed: ${err.message}`);
    } finally {
      setIsBackingUp(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Header */}
        <div className="bg-[#0A1628] text-white px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">
                {t.settingsTitle}
              </h2>
              <p className="text-xs text-slate-400">
                EventSaathi Uttar Pradesh · Version {settings.apkVersion}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* APK Download Section */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-[#1D4ED8]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Android Release
                </span>
                <h3 className="font-display text-base font-bold text-[#0A1628] mt-1.5">
                  {t.downloadAndroidApk}
                </h3>
              </div>
              {settings.updateAvailable && settings.apkUrl && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-lg animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {t.updateAvailableBadge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs border-y border-slate-200 py-3">
              <div>
                <span className="text-slate-500 block">{t.apkVersionLabel}</span>
                <span className="font-mono font-bold text-[#0A1628]">
                  {settings.apkVersion}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">{t.apkReleaseDateLabel}</span>
                <span className="font-mono font-medium text-slate-700">
                  {settings.apkReleaseDate}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">{t.apkFileSizeLabel}</span>
                <span className="font-mono font-medium text-slate-700">
                  {settings.apkFileSize}
                </span>
              </div>
            </div>

            {settings.apkUrl ? (
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={settings.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 px-5 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-blue-500/20"
                >
                  <Download className="w-4 h-4" />
                  {t.downloadNow}
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                </a>
                <span className="text-[11px] text-slate-500 text-center sm:text-left">
                  Direct secure APK download for Android phones & tablets.
                </span>
              </div>
            ) : (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900">
                    {t.apkComingSoon}
                  </h4>
                  <p className="text-xs text-amber-700 mt-0.5">
                    {t.apkComingSoonDesc}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Google Drive Cloud Backup Section */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                  <Cloud className="w-3.5 h-3.5" />
                  Google Workspace Integration
                </span>
                <h3 className="font-display text-base font-bold text-[#0A1628] mt-1.5">
                  {t.googleDriveSync}
                </h3>
              </div>
            </div>

            {!isDriveConnected ? (
              <div>
                <p className="text-xs text-slate-600 mb-3">
                  Connect your Google Drive account to securely backup your event bookings, vendor invoices, and client lists to the cloud.
                </p>
                <button
                  type="button"
                  onClick={handleConnectDrive}
                  className="px-5 py-2.5 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <Cloud className="w-4 h-4" />
                  {t.connectDrive}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                  <span className="text-xs font-semibold text-emerald-900 inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Google Drive Connected
                  </span>
                  <button
                    type="button"
                    onClick={handleBackupToDrive}
                    disabled={isBackingUp}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isBackingUp ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cloud className="w-3.5 h-3.5" />}
                    {t.backupToDrive}
                  </button>
                </div>

                {backupMessage && (
                  <div className="p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-xl font-medium">
                    {backupMessage}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700">
                      {t.viewDriveBackups}
                    </h4>
                    <button
                      type="button"
                      onClick={() => fetchDriveFiles(driveToken)}
                      className="text-xs text-[#2563EB] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Refresh
                    </button>
                  </div>

                  {isLoadingFiles ? (
                    <div className="text-xs text-slate-500 py-2">Loading Drive backups...</div>
                  ) : driveFiles.length === 0 ? (
                    <div className="text-xs text-slate-500 py-2">No EventSaathi backups found in your Google Drive.</div>
                  ) : (
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white max-h-40 overflow-y-auto">
                      {driveFiles.map((file) => (
                        <div key={file.id} className="p-3 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-[#2563EB]" />
                            <span className="font-medium text-slate-800">{file.name}</span>
                          </div>
                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                            >
                              Open <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Share & Invite Section */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#0A1628]">
                  {t.shareAppModalTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {t.shareAppSubtitle}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="p-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={handleShareTelegram}
                className="p-3 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl text-sky-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Telegram
              </button>
              <button
                type="button"
                onClick={handleShareFacebook}
                className="p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl text-blue-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Facebook
              </button>
              <button
                type="button"
                onClick={handleNativeShare}
                className="p-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl text-indigo-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                More Apps
              </button>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-lg text-slate-700"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-4 py-2 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedLink ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Referral & Invite Stats if logged in */}
          {currentUser && (
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600 text-white">
                    <Gift className="w-3.5 h-3.5" />
                    {t.referralStatsTitle}
                  </span>
                  <p className="text-xs text-slate-600 mt-1.5">
                    Share your unique referral link with event service providers and earn platform bonus credits.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-blue-100">
                <div>
                  <span className="text-[11px] text-slate-500 block">{t.totalReferrals}</span>
                  <span className="font-mono text-base font-bold text-[#0A1628]">4</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">{t.inviteClicks}</span>
                  <span className="font-mono text-base font-bold text-[#1D4ED8]">32</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">{t.referralEarnings}</span>
                  <span className="font-mono text-base font-bold text-emerald-600">₹2,000</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-lg text-slate-700"
                />
                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedRef ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedRef ? 'Copied' : t.copyReferralLink}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            EventSaathi · Uttar Pradesh Marketplace
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
