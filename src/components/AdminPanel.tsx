/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import {
  CheckCircle,
  MapPin,
  ShieldCheck,
  XCircle,
  Smartphone,
  Save,
  Check,
} from 'lucide-react';
import { UP_DISTRICTS } from '../data/upDistricts';
import { TRANSLATIONS } from '../i18n/translations';
import {
  AdminComplaint,
  AppSettings,
  DjBusiness,
  Language,
  ScreenId,
  UserAccount,
  WorkerProfile,
} from '../types/marketplace';
import { LanguageToggle } from './LanguageToggle';

interface AdminPanelProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserAccount | null;
  businesses: DjBusiness[];
  workers: Record<string, WorkerProfile>;
  complaints: AdminComplaint[];
  settings: AppSettings;
  onUpdateBusinessVerification: (businessId: string, verified: boolean) => void;
  onResolveComplaint: (complaintId: string) => void;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectDistrictPage: (district: string) => void;
}

export function AdminPanel({
  language,
  onLanguageChange,
  currentUser,
  businesses,
  complaints,
  settings,
  onUpdateBusinessVerification,
  onResolveComplaint,
  onUpdateSettings,
  onSelectDistrictPage,
}: AdminPanelProps) {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<
    'verifications' | 'districts' | 'complaints' | 'apk'
  >('verifications');

  // APK settings form state
  const [apkUrl, setApkUrl] = useState(settings.apkUrl);
  const [apkVersion, setApkVersion] = useState(settings.apkVersion);
  const [apkReleaseDate, setApkReleaseDate] = useState(settings.apkReleaseDate);
  const [apkFileSize, setApkFileSize] = useState(settings.apkFileSize);
  const [updateAvailable, setUpdateAvailable] = useState(settings.updateAvailable);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveApk = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      apkUrl: apkUrl.trim(),
      apkVersion: apkVersion.trim() || 'v1.3.0',
      apkReleaseDate: apkReleaseDate.trim() || '2026-12-18',
      apkFileSize: apkFileSize.trim() || '19.4 MB',
      updateAvailable,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-300 font-medium mb-1">
              Uttar Pradesh Platform Administration · {currentUser?.fullName ?? 'Admin'}
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.adminTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              {t.adminSubtitle}
            </p>
          </div>
          <LanguageToggle
            language={language}
            onChange={onLanguageChange}
            variant="dark"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Admin Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              activeTab === 'verifications'
                ? 'bg-[#0A1628] text-white'
                : 'text-slate-600 hover:text-[#0A1628]'
            }`}
          >
            {t.adminTabVerifications} ({businesses.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('districts')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              activeTab === 'districts'
                ? 'bg-[#0A1628] text-white'
                : 'text-slate-600 hover:text-[#0A1628]'
            }`}
          >
            {t.adminTabDistricts} (75 UP)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('complaints')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              activeTab === 'complaints'
                ? 'bg-[#0A1628] text-white'
                : 'text-slate-600 hover:text-[#0A1628]'
            }`}
          >
            {t.adminTabComplaints} ({complaints.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('apk')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              activeTab === 'apk'
                ? 'bg-[#0A1628] text-white'
                : 'text-slate-600 hover:text-[#0A1628]'
            }`}
          >
            📱 {t.adminApkTab}
          </button>
        </div>

        {activeTab === 'verifications' ? (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                UP Vendor & Business Verification Requests
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Review submitted documents and grant verified blue badges across UP districts.
              </p>
            </div>

            <div className="divide-y divide-slate-200">
              {businesses.map((biz) => (
                <div
                  key={biz.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#1D4ED8]">{biz.district}, UP</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{biz.contactPhone}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0A1628] flex items-center gap-2">
                      {biz.businessName}
                      {biz.verified && (
                        <ShieldCheck className="w-4 h-4 text-blue-600 fill-blue-50" />
                      )}
                    </h3>
                    <p className="text-xs text-slate-600">{biz.tagline}</p>
                    <div className="text-[11px] text-blue-700 font-medium">
                      Coverage: {(biz.serviceCoverageDistricts || []).join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {biz.verified ? (
                      <button
                        type="button"
                        onClick={() => onUpdateBusinessVerification(biz.id, false)}
                        className="px-3.5 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        Revoke Verification
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onUpdateBusinessVerification(biz.id, true)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <CheckCircle className="w-4 h-4" />
                        {t.approveVendor}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'districts' ? (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden p-6 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                All 75 Districts of Uttar Pradesh
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Exclusive UP operational boundary. Click any district to open its dedicated location directory page.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {UP_DISTRICTS.map((dist) => {
                const count = businesses.filter(
                  (b) =>
                    b.district.toLowerCase() === dist.toLowerCase() ||
                    (b.serviceCoverageDistricts || []).some(
                      (d) => d.toLowerCase() === dist.toLowerCase()
                    )
                ).length;
                return (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => onSelectDistrictPage(dist)}
                    className="p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between min-h-[72px]"
                  >
                    <span className="font-semibold text-xs text-[#0A1628] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#2563EB]" />
                      {dist}
                    </span>
                    <span className="text-[11px] text-slate-500 tabular-nums mt-1">
                      {count} active vendors
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : activeTab === 'apk' ? (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden p-6 space-y-6 max-w-3xl">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0A1628] flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-[#2563EB]" />
                Android APK & Mobile App Release Management
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Configure the secure APK download URL, version, release date, and update notifications for Android users.
              </p>
            </div>

            {savedSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" />
                APK settings updated successfully!
              </div>
            )}

            <form onSubmit={handleSaveApk} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.apkUrlLabel}
                </label>
                <input
                  type="url"
                  value={apkUrl}
                  onChange={(e) => setApkUrl(e.target.value)}
                  placeholder="https://github.com/.../eventsaathi.apk (Leave blank for Coming Soon)"
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
                />
                <span className="text-[11px] text-slate-500 mt-1 block">
                  If left empty, the app displays "Android APK Coming Soon" in Settings.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.apkVersionLabel}
                  </label>
                  <input
                    type="text"
                    value={apkVersion}
                    onChange={(e) => setApkVersion(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.apkReleaseDateLabel}
                  </label>
                  <input
                    type="date"
                    value={apkReleaseDate}
                    onChange={(e) => setApkReleaseDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.apkFileSizeLabel}
                  </label>
                  <input
                    type="text"
                    value={apkFileSize}
                    onChange={(e) => setApkFileSize(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="updateAvailable"
                  checked={updateAvailable}
                  onChange={(e) => setUpdateAvailable(e.target.checked)}
                  className="w-4 h-4 text-[#2563EB] rounded border-slate-300 focus:ring-[#2563EB]"
                />
                <label htmlFor="updateAvailable" className="text-xs font-semibold text-slate-700">
                  Show "Update Available!" notification badge in user settings
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-blue-500/20"
                >
                  <Save className="w-4 h-4" />
                  {t.saveChanges}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                Customer Complaints & Support Tickets
              </h2>
            </div>

            {complaints.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No active complaints.
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {complaints.map((cmp) => (
                  <div
                    key={cmp.id}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 font-mono">
                        Reporter: {cmp.reporterName} ({cmp.createdAt})
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0A1628]">
                        {cmp.subject}
                      </h3>
                      <p className="text-xs text-slate-600">{cmp.details}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {cmp.status === 'open' ? (
                        <button
                          type="button"
                          onClick={() => onResolveComplaint(cmp.id)}
                          className="px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          {t.resolveComplaint}
                        </button>
                      ) : (
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-md border border-emerald-200">
                          Resolved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
