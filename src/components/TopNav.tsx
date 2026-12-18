import {
  CalendarCheck2,
  Compass,
  Home,
  LayoutDashboard,
  Layers,
  Settings,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { Language, ScreenId, UserAccount } from '../types/marketplace';
import { Logo } from './Logo';

interface TopNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  language: Language;
  currentUser: UserAccount | null;
  onOpenDashboard: () => void;
  onOpenShareModal: () => void;
  onOpenSettings: () => void;
}

export function TopNav({
  currentScreen,
  onNavigate,
  language,
  currentUser,
  onOpenDashboard,
  onOpenShareModal,
  onOpenSettings,
}: TopNavProps) {
  const t = TRANSLATIONS[language];

  const isDashboardActive =
    currentScreen === 'customer' ||
    currentScreen === 'owner' ||
    currentScreen === 'worker';

  const primaryCtaLabel = currentUser
    ? currentUser.fullName.split(' ')[0]
    : t.signIn;

  return (
    <>
      {/* Desktop Top Bar — Strictly 3 zones separated by gap-8 */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark only */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <Logo variant="light" />
          </button>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-5 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentScreen === 'home'
                  ? 'text-[#0A1628] border-[#2563EB] font-semibold'
                  : 'text-slate-600 border-transparent hover:text-[#0A1628] hover:border-slate-300'
              }`}
            >
              {t.navHome}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('customer')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentScreen === 'customer'
                  ? 'text-[#0A1628] border-[#2563EB] font-semibold'
                  : 'text-slate-600 border-transparent hover:text-[#0A1628] hover:border-slate-300'
              }`}
            >
              {t.navExplore}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('plan_event')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 text-[#1D4ED8] font-semibold ${
                currentScreen === 'plan_event'
                  ? 'border-[#2563EB]'
                  : 'border-transparent hover:border-blue-300'
              }`}
            >
              ✨ {t.navPlanEvent}
            </button>
            <button
              type="button"
              onClick={onOpenDashboard}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                isDashboardActive && currentScreen !== 'customer'
                  ? 'text-[#0A1628] border-[#2563EB] font-semibold'
                  : 'text-slate-600 border-transparent hover:text-[#0A1628] hover:border-slate-300'
              }`}
            >
              {t.navDashboards}
            </button>
            {currentUser?.role === 'admin' && (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  currentScreen === 'admin'
                    ? 'text-[#0A1628] border-[#2563EB] font-semibold'
                    : 'text-slate-600 border-transparent hover:text-[#0A1628]'
                }`}
              >
                {t.navAdmin}
              </button>
            )}
          </nav>

          {/* Zone 3: Actions (Share + Settings + Auth) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenShareModal}
              className="px-3.5 py-2 min-h-[40px] bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              {t.shareAppBtn}
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Settings & APK"
              className="p-2.5 min-h-[40px] min-w-[40px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#0A1628] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {primaryCtaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Header (52px) */}
      <header className="md:hidden sticky top-0 z-40 h-[52px] bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg whitespace-nowrap shrink-0"
        >
          <Logo variant="light" compact />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShareModal}
            aria-label={t.shareAppBtn}
            className="p-2 rounded-lg bg-blue-50 text-[#1D4ED8] cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Settings & APK"
            className="p-2 rounded-lg bg-slate-100 text-slate-700 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('auth')}
            className="px-3 py-1.5 min-h-[36px] text-xs font-semibold text-white bg-[#0A1628] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {primaryCtaLabel}
          </button>
        </div>
      </header>

      {/* Mobile Thumb-Zone Bottom Tab Bar (64px) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors ${
            currentScreen === 'home' ? 'text-[#2563EB]' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            {t.navHome}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('customer')}
          className={`flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors ${
            currentScreen === 'customer' ? 'text-[#2563EB]' : 'text-slate-500'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            {t.navExplore}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('plan_event')}
          className={`flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors ${
            currentScreen === 'plan_event' ? 'text-[#2563EB]' : 'text-slate-500'
          }`}
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            Plan
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenDashboard}
          className={`flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors ${
            isDashboardActive && currentScreen !== 'customer'
              ? 'text-[#2563EB]'
              : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            Dash
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('booking')}
          className={`flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors ${
            currentScreen === 'booking' ? 'text-[#2563EB]' : 'text-slate-500'
          }`}
        >
          <CalendarCheck2 className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            Book
          </span>
        </button>
      </nav>
    </>
  );
}
