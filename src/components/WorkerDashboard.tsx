import { FormEvent, useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  Check,
  Clock,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { CITIES, ROLE_LABELS, TRANSLATIONS } from '../i18n/translations';
import { formatInr } from '../services/marketplaceService';
import {
  Language,
  ScreenId,
  UserAccount,
  UserRole,
  WorkerProfile,
  WorkRequest,
  WorkRequestStatus,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';

interface WorkerDashboardProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserAccount | null;
  workers: Record<string, WorkerProfile>;
  workRequests: WorkRequest[];
  onUpdateWorker: (role: string, profile: WorkerProfile) => void;
  onRespondWorkRequest: (requestId: string, status: WorkRequestStatus) => void;
  onNavigate: (screen: ScreenId) => void;
}

const WORKER_ROLES: UserRole[] = [
  'dj_operator',
  'cook',
  'waiter',
  'light_operator',
  'photographer',
  'helper',
  'cleaning_staff',
];

const UPCOMING_DATES = [
  { iso: '2026-12-25', day: 'Fri', dateNum: '25 Dec' },
  { iso: '2026-12-26', day: 'Sat', dateNum: '26 Dec' },
  { iso: '2026-12-27', day: 'Sun', dateNum: '27 Dec' },
  { iso: '2026-12-28', day: 'Mon', dateNum: '28 Dec' },
  { iso: '2026-12-29', day: 'Tue', dateNum: '29 Dec' },
  { iso: '2026-12-30', day: 'Wed', dateNum: '30 Dec' },
  { iso: '2026-12-31', day: 'Thu', dateNum: '31 Dec' },
  { iso: '2027-01-01', day: 'Fri', dateNum: '01 Jan' },
];

export function WorkerDashboard({
  language,
  onLanguageChange,
  currentUser,
  workers,
  workRequests,
  onUpdateWorker,
  onRespondWorkRequest,
  onNavigate,
}: WorkerDashboardProps) {
  const t = TRANSLATIONS[language];

  const initialRole: string =
    currentUser && currentUser.role !== 'customer' && currentUser.role !== 'dj_owner' && currentUser.role !== 'admin'
      ? currentUser.role
      : 'dj_operator';

  const [selectedRole, setSelectedRole] = useState<string>(initialRole);
  const profile = workers[selectedRole] ?? workers['dj_operator'];

  const [fullName, setFullName] = useState(profile?.fullName ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [workCategoryLabel, setWorkCategoryLabel] = useState(
    profile?.workCategoryLabel ?? ''
  );
  const [experienceYears, setExperienceYears] = useState(
    String(profile?.experienceYears ?? 5)
  );
  const [city, setCity] = useState(profile?.city ?? 'Jaipur');
  const [dailyWageInr, setDailyWageInr] = useState(
    String(profile?.dailyWageInr ?? 2500)
  );
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName);
      setPhone(profile.phone);
      setWorkCategoryLabel(profile.workCategoryLabel);
      setExperienceYears(String(profile.experienceYears));
      setCity(profile.city);
      setDailyWageInr(String(profile.dailyWageInr));
      setBio(profile.bio);
    }
  }, [profile, selectedRole]);

  if (!profile) {
    return <div>Loading worker profile...</div>;
  }

  const roleRequests = workRequests.filter(
    (req) => req.roleNeeded === selectedRole
  );

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateWorker(selectedRole, {
      ...profile,
      fullName: fullName.trim() || profile.fullName,
      phone: phone.trim() || profile.phone,
      workCategoryLabel: workCategoryLabel.trim() || profile.workCategoryLabel,
      experienceYears: Math.max(0, Number(experienceYears) || 0),
      city,
      dailyWageInr: Math.max(500, Number(dailyWageInr) || profile.dailyWageInr),
      bio: bio.trim() || profile.bio,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  const toggleDate = (iso: string) => {
    const exists = profile.availableDates.includes(iso);
    const nextDates = exists
      ? profile.availableDates.filter((d) => d !== iso)
      : [...profile.availableDates, iso];
    onUpdateWorker(selectedRole, {
      ...profile,
      availableDates: nextDates,
    });
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-300 font-medium mb-1">
              {ROLE_LABELS[selectedRole as UserRole]?.[language] ?? selectedRole} · {profile.city}
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.workerDashTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              {t.workerDashSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageToggle language={language} onChange={onLanguageChange} variant="dark" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Worker Role Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center p-1 bg-white border border-slate-200 rounded-lg gap-1">
            {WORKER_ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRole(r)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedRole === r
                    ? 'bg-[#0A1628] text-white'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {ROLE_LABELS[r][language]}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500">
            Expected Daily Wage:{' '}
            <span className="font-mono font-bold text-[#0A1628] tabular-nums">
              {formatInr(profile.dailyWageInr)} / day
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Worker Profile Form */}
          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit"
          >
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <ImageWithFallback
                  src={profile.avatarImage}
                  alt={profile.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-[#2563EB]">
                  {ROLE_LABELS[selectedRole as UserRole]?.[language]}
                </div>
                <h2 className="font-display text-lg font-bold text-[#0A1628] truncate">
                  {profile.fullName}
                </h2>
                <div className="text-xs text-slate-500 tabular-nums">
                  {profile.experienceYears} yrs exp · {profile.city}
                </div>
              </div>
              {savedNotice && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                  Saved
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.fullName}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.phoneNumber}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.workCategoryLabel}
              </label>
              <input
                type="text"
                value={workCategoryLabel}
                onChange={(e) => setWorkCategoryLabel(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.experienceYearsLabel}
                </label>
                <input
                  type="number"
                  min={0}
                  max={40}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.cityLabel}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.dailyWageLabel}
                </label>
                <input
                  type="number"
                  min={500}
                  step={100}
                  value={dailyWageInr}
                  onChange={(e) => setDailyWageInr(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bio & Skills
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 min-h-[44px] bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Update Worker Profile
            </button>
          </form>

          {/* Right: Available Dates + Work Requests */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A1628]">
                    {t.availableDatesTitle}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.availableDatesHint}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                  {profile.availableDates.length} / {UPCOMING_DATES.length} {t.available}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {UPCOMING_DATES.map((d) => {
                  const isAvailable = profile.availableDates.includes(d.iso);
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => toggleDate(d.iso)}
                      className={`p-2 rounded-xl border text-center transition-colors min-h-[60px] flex flex-col items-center justify-center cursor-pointer ${
                        isAvailable
                          ? 'bg-[#0A1628] text-white border-[#0A1628]'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-[10px] opacity-80">{d.day}</span>
                      <span className="text-xs font-bold tabular-nums mt-0.5">
                        {d.dateNum}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-slate-200">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.workRequestsTitle}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Shift invitations from business owners matching your role.
                </p>
              </div>

              {roleRequests.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No active work requests for this role.
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {roleRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="text-xs text-[#1D4ED8] font-semibold inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          {req.businessName}
                        </div>
                        <h3 className="font-display text-base font-bold text-[#0A1628]">
                          {req.eventTitle}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                            {req.eventDate}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {req.shiftHours}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {req.venueArea}, {req.district}
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                        <div className="font-mono text-base font-bold text-[#0A1628] tabular-nums">
                          {formatInr(req.offeredWageInr)}
                        </div>

                        {req.status === 'pending' ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onRespondWorkRequest(req.id, 'accepted')
                              }
                              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              {t.acceptShift}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onRespondWorkRequest(req.id, 'declined')
                              }
                              className="px-3.5 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              {t.declineShift}
                            </button>
                          </div>
                        ) : (
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-md border ${
                              req.status === 'accepted'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}
                          >
                            {req.status === 'accepted' ? t.accepted : t.declined}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
