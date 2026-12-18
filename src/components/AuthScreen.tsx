import { FormEvent, useState } from 'react';
import {
  Briefcase,
  ChefHat,
  HardHat,
  Headphones,
  Lightbulb,
  LogOut,
  ShieldCheck,
  User,
  Utensils,
} from 'lucide-react';
import { UP_DISTRICTS } from '../data/upDistricts';
import { ROLE_LABELS, TRANSLATIONS } from '../i18n/translations';
import {
  Language,
  ScreenId,
  UserAccount,
  UserRole,
} from '../types/marketplace';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';

interface AuthScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserAccount | null;
  sampleAccounts: UserAccount[];
  onSignIn: (account: UserAccount) => void;
  onRegister: (account: UserAccount) => void;
  onSignOut: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const ALL_ROLES: UserRole[] = [
  'customer',
  'dj_owner',
  'dj_operator',
  'cook',
  'waiter',
  'light_operator',
  'photographer',
  'helper',
  'admin',
];

function getRoleIcon(role: UserRole) {
  switch (role) {
    case 'customer':
      return <User className="w-4 h-4" />;
    case 'dj_owner':
      return <Briefcase className="w-4 h-4" />;
    case 'dj_operator':
      return <Headphones className="w-4 h-4" />;
    case 'cook':
    case 'halwai':
      return <ChefHat className="w-4 h-4" />;
    case 'waiter':
      return <Utensils className="w-4 h-4" />;
    case 'light_operator':
      return <Lightbulb className="w-4 h-4" />;
    default:
      return <HardHat className="w-4 h-4" />;
  }
}

export function AuthScreen({
  language,
  onLanguageChange,
  currentUser,
  sampleAccounts,
  onSignIn,
  onRegister,
  onSignOut,
  onNavigate,
}: AuthScreenProps) {
  const t = TRANSLATIONS[language];
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Lucknow');
  const [pincode, setPincode] = useState('226001');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      const matched =
        sampleAccounts.find((a) => a.role === selectedRole) ?? sampleAccounts[0];
      onSignIn({
        ...matched,
        email: email.trim() || matched.email,
      });
    } else {
      const newAcc: UserAccount = {
        id: `usr_${Date.now()}`,
        fullName: fullName.trim() || 'New UP User',
        email: email.trim() || 'user@eventsaathi.in',
        phone: phone.trim() || '+91 98000 00000',
        state: 'Uttar Pradesh',
        district,
        city: district,
        pincode: pincode.trim() || '226001',
        role: selectedRole,
        createdAt: new Date().toISOString().slice(0, 10),
        isSample: false,
      };
      onRegister(newAcc);
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <Logo variant="light" />
          <LanguageToggle language={language} onChange={onLanguageChange} />
        </div>

        {currentUser && (
          <div className="mb-6 bg-[#0A1628] text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-blue-300 font-medium">
                Active UP Session · {ROLE_LABELS[currentUser.role]?.[language] ?? currentUser.role}
              </div>
              <div className="font-display text-lg font-bold mt-0.5">
                {currentUser.fullName} ({currentUser.district}, UP)
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                {currentUser.email} · {currentUser.phone}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (currentUser.role === 'customer') onNavigate('customer');
                  else if (currentUser.role === 'admin') onNavigate('admin');
                  else if (currentUser.role === 'dj_owner') onNavigate('owner');
                  else onNavigate('worker');
                }}
                className="px-4 py-2 bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Open My Dashboard
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.signOut}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Login / Register Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-[#0A1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {t.tabSignIn}
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-white text-[#0A1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {t.tabRegister}
              </button>
            </div>

            <h1 className="font-display text-2xl font-bold text-[#0A1628]">
              {mode === 'login' ? t.authTitleLogin : t.authTitleRegister}
            </h1>
            <p className="text-sm text-slate-600 mt-1 mb-6">{t.authSubtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  {t.selectAccountType}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ALL_ROLES.map((role) => {
                    const active = selectedRole === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`px-3.5 py-2.5 min-h-[44px] rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0A1628] text-white border-[#0A1628]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-blue-50 text-[#1D4ED8]'
                          }`}
                        >
                          {getRoleIcon(role)}
                        </span>
                        <span className="text-xs font-semibold truncate">
                          {ROLE_LABELS[role]?.[language] ?? role}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.phoneNumber}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.emailAddress}
                  </label>
                  <input
                    type="email"
                    required={mode === 'register'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.in"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                {mode === 'register' ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.districtLabel} (Uttar Pradesh)
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
                    >
                      {UP_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.passwordLabel}
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                )}
              </div>

              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.pincodeLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="226001"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.passwordLabel}
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create password"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              )}

              <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg flex items-start gap-2.5 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <span>{t.noOtpNotice}</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 min-h-[46px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {mode === 'login' ? t.signInBtn : t.createAccountBtn}
              </button>
            </form>
          </div>

          {/* Right Column: Instant Sample Prototype Accounts */}
          <div className="lg:col-span-5 bg-[#0A1628] text-white rounded-2xl p-6 sm:p-7 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold">
                {t.quickDemoAccess}
              </h2>
              <p className="text-xs text-slate-300 mt-1">{t.quickDemoHint}</p>
            </div>

            <div className="space-y-2.5">
              {sampleAccounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => onSignIn(acc)}
                  className="w-full p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400/50 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                      {getRoleIcon(acc.role)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-blue-300">
                        {ROLE_LABELS[acc.role]?.[language] ?? acc.role}
                      </div>
                      <div className="text-sm font-bold text-white truncate">
                        {acc.fullName}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {acc.district}, UP · {acc.email}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-300 whitespace-nowrap shrink-0">
                    Open →
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-slate-400">
              {t.supabaseReadyNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
