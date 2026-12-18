import { useState } from 'react';
import {
  Calendar,
  Camera,
  Layers,
  MapPin,
  RefreshCcw,
  Search,
  Star,
  XCircle,
} from 'lucide-react';
import { CATEGORY_LABELS, CITIES, TRANSLATIONS } from '../i18n/translations';
import { formatInr } from '../services/marketplaceService';
import {
  Booking,
  BookingStatus,
  DjBusiness,
  Language,
  MultiServiceEventPlan,
  ScreenId,
  ServiceCategory,
  ServicePackage,
  UserAccount,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';

interface CustomerDashboardProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserAccount | null;
  businesses: DjBusiness[];
  bookings: Booking[];
  multiEvents: MultiServiceEventPlan[];
  onSelectBusiness: (biz: DjBusiness) => void;
  onBookPackage: (biz: DjBusiness, pkg: ServicePackage) => void;
  onCancelBooking: (bookingId: string) => void;
  onRequestRefund: (bookingId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORIES: Array<ServiceCategory | 'all'> = [
  'all',
  'dj_and_sound',
  'tent_and_pandal',
  'catering',
  'cook_and_halwai',
  'wedding_decoration',
  'photography',
  'makeup_artist',
  'event_planner',
];

function StatusLabel({ status, language }: { status: BookingStatus; language: Language }) {
  const t = TRANSLATIONS[language];
  const map: Record<BookingStatus, { label: string; style: string }> = {
    draft: { label: t.draft, style: 'text-slate-600 bg-slate-100 border-slate-200' },
    pending: { label: t.pending, style: 'text-amber-800 bg-amber-50 border-amber-200' },
    confirmed: { label: t.confirmed, style: 'text-emerald-800 bg-emerald-50 border-emerald-200' },
    rejected: { label: t.rejected, style: 'text-rose-800 bg-rose-50 border-rose-200' },
    cancelled: { label: t.cancelled, style: 'text-slate-700 bg-slate-200 border-slate-300' },
    completed: { label: t.completed, style: 'text-blue-800 bg-blue-50 border-blue-200' },
  };
  const item = map[status] ?? map.pending;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-md border ${item.style}`}>
      {item.label}
    </span>
  );
}

export function CustomerDashboard({
  language,
  onLanguageChange,
  currentUser,
  businesses,
  bookings,
  multiEvents,
  onSelectBusiness,
  onBookPackage,
  onCancelBooking,
  onRequestRefund,
  onNavigate,
}: CustomerDashboardProps) {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All Cities');
  const [category, setCategory] = useState<ServiceCategory | 'all'>('all');
  const [activeSection, setActiveSection] = useState<'discover' | 'history' | 'my_events'>('discover');

  const filteredBusinesses = businesses.filter((b) => {
    const cityMatch = city === 'All Cities' || b.city === city;
    const catMatch = category === 'all' || b.categories.includes(category);
    const q = query.trim().toLowerCase();
    const qMatch =
      !q ||
      b.businessName.toLowerCase().includes(q) ||
      b.tagline.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.packages.some((p) => p.title.toLowerCase().includes(q));
    return cityMatch && catMatch && qMatch;
  });

  const customerBookings = bookings;

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-300 font-medium mb-1">
              {currentUser ? `${currentUser.fullName} · ${currentUser.city}` : t.sampleDataTag}
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.customerDashTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              {t.customerDashSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('plan_event')}
              className="px-4 py-2 bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              ✨ {t.navPlanEvent}
            </button>
            <LanguageToggle language={language} onChange={onLanguageChange} variant="dark" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveSection('discover')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'discover'
                  ? 'bg-[#0A1628] text-white'
                  : 'text-slate-600 hover:text-[#0A1628]'
              }`}
            >
              {t.navExplore} ({filteredBusinesses.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('history')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'history'
                  ? 'bg-[#0A1628] text-white'
                  : 'text-slate-600 hover:text-[#0A1628]'
              }`}
            >
              {t.bookingHistoryTitle} ({customerBookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('my_events')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === 'my_events'
                  ? 'bg-[#0A1628] text-white'
                  : 'text-slate-600 hover:text-[#0A1628]'
              }`}
            >
              Multi-Service Events ({multiEvents.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="px-4 py-2.5 min-h-[42px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            + {t.requestBooking}
          </button>
        </div>

        {activeSection === 'discover' ? (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 flex items-center gap-2.5 px-3 py-2.5 border border-slate-200 rounded-lg bg-slate-50 focus-within:border-[#2563EB] focus-within:bg-white">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchBusinessesPlaceholder}
                    className="w-full text-sm text-slate-900 bg-transparent focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5 border border-slate-200 rounded-lg bg-slate-50">
                  <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-label={t.selectCity}
                    className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      category === cat
                        ? 'bg-[#0A1628] text-white border-[#0A1628]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {cat === 'all' ? t.allCategories : CATEGORY_LABELS[cat][language]}
                  </button>
                ))}
              </div>
            </div>

            {/* Businesses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map((biz) => {
                const primaryPkg = biz.packages[0];
                return (
                  <div
                    key={biz.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-slate-100">
                        <ImageWithFallback
                          src={biz.coverImage}
                          alt={biz.businessName}
                          fallbackTitle={biz.businessName}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onSelectBusiness(biz)}
                          className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-[#0A1628]/85 hover:bg-[#0A1628] text-white text-xs font-medium inline-flex items-center gap-1.5 backdrop-blur-sm cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span className="tabular-nums">{biz.media.length}</span>
                        </button>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                          <span className="font-semibold text-[#1D4ED8]">
                            {CATEGORY_LABELS[biz.primaryCategory][language]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{biz.city}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-700 font-semibold tabular-nums">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            {biz.rating.toFixed(1)}
                          </span>
                        </div>

                        <h2 className="font-display text-lg font-bold text-[#0A1628]">
                          {biz.businessName}
                        </h2>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {biz.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                          {biz.packages.slice(0, 2).map((pkg) => (
                            <div
                              key={pkg.id}
                              className="flex items-center justify-between gap-2 text-xs"
                            >
                              <span className="text-slate-700 font-medium truncate">
                                {pkg.title}
                              </span>
                              <span className="font-mono font-bold text-[#0A1628] tabular-nums shrink-0">
                                {formatInr(pkg.priceInr)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectBusiness(biz)}
                        className="py-2.5 px-3 min-h-[44px] border border-slate-300 hover:border-[#0A1628] text-[#0A1628] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        {t.viewProfile}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          primaryPkg
                            ? onBookPackage(biz, primaryPkg)
                            : onSelectBusiness(biz)
                        }
                        className="py-2.5 px-3 min-h-[44px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        {t.requestBooking}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeSection === 'history' ? (
          /* Booking History View */
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.bookingHistoryTitle}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage individual booking requests, cancellations, and refund status.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="px-4 py-2 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                + New Booking Request
              </button>
            </div>

            {customerBookings.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                {t.noBookingsFound}
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {customerBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#0A1628] tabular-nums">
                          {booking.bookingCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.eventType}</span>
                        {booking.isSample && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-blue-700 font-medium">
                              {t.sampleDataTag}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0A1628]">
                        {booking.businessName} — {booking.packageTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-0.5">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          {booking.eventDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {booking.eventLocation}, {booking.city}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 justify-between md:justify-end shrink-0">
                      <div className="text-left md:text-right">
                        <div className="font-mono text-base font-bold text-[#0A1628] tabular-nums">
                          {formatInr(booking.totalPriceInr)}
                        </div>
                        <div className="text-xs text-slate-500 tabular-nums">
                          Advance {formatInr(booking.advanceInr)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <StatusLabel status={booking.status} language={language} />

                        {booking.status === 'pending' || booking.status === 'confirmed' ? (
                          <button
                            type="button"
                            onClick={() => onCancelBooking(booking.id)}
                            className="px-3 py-1.5 border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            {t.cancelBooking}
                          </button>
                        ) : null}

                        {booking.status === 'cancelled' && !booking.refundStatus && (
                          <button
                            type="button"
                            onClick={() => onRequestRefund(booking.id)}
                            className="px-3 py-1.5 bg-blue-50 text-[#1D4ED8] hover:bg-blue-100 text-xs font-semibold rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <RefreshCcw className="w-3.5 h-3.5" />
                            {t.requestRefund}
                          </button>
                        )}
                        {booking.refundStatus && (
                          <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded">
                            Refund: {booking.refundStatus}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Multi-Service Events View */
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden p-6 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.eventDashboardTitle}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Multi-vendor coordinated celebrations planned via Plan Your Event.
              </p>
            </div>

            {multiEvents.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No multi-service event plans created yet. Use <strong>Plan Your Event</strong> to start.
              </div>
            ) : (
              <div className="space-y-4">
                {multiEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="border border-slate-200 rounded-xl p-5 space-y-4 bg-slate-50/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#2563EB] font-semibold">
                          {ev.eventType} · {ev.eventDate}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#0A1628]">
                          {ev.eventTitle}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {ev.eventLocation}, {ev.city}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500">{t.estimatedBudget}</div>
                        <div className="font-mono text-lg font-bold text-[#0A1628] tabular-nums">
                          {formatInr(ev.totalEstimatedBudget)}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Layers className="w-4 h-4 text-[#2563EB]" />
                        {ev.selectedVendorIds.length} Vendors Dispatched
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveSection('history')}
                        className="text-[#2563EB] font-semibold hover:underline cursor-pointer"
                      >
                        View Individual Bookings →
                      </button>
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
