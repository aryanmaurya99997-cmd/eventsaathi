import { FormEvent, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Plus,
  Trash2,
} from 'lucide-react';
import { CATEGORY_LABELS, CITIES, TRANSLATIONS } from '../i18n/translations';
import { formatInr, MarketplaceHelpers } from '../services/marketplaceService';
import {
  Booking,
  DjBusiness,
  EventType,
  Language,
  MultiServiceEventPlan,
  ScreenId,
  UserAccount,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';

interface PlanEventPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  businesses: DjBusiness[];
  currentUser: UserAccount | null;
  onAddMultiEventBookings: (
    eventPlan: MultiServiceEventPlan,
    bookings: Booking[]
  ) => void;
  onNavigate: (screen: ScreenId) => void;
}

const EVENT_TYPES: EventType[] = [
  'Wedding / Baraat',
  'Sangeet / Mehndi',
  'Reception',
  'Corporate Event',
  'Birthday / Private Party',
  'Anniversary / Shagun',
  'College Fest / Garba',
];

export function PlanEventPage({
  language,
  onLanguageChange,
  businesses,
  currentUser,
  onAddMultiEventBookings,
  onNavigate,
}: PlanEventPageProps) {
  const t = TRANSLATIONS[language];

  const [eventTitle, setEventTitle] = useState('Grand Wedding & Celebration');
  const [eventDate, setEventDate] = useState('2026-12-28');
  const [city, setCity] = useState('Jaipur');
  const [eventLocation, setEventLocation] = useState('Clarks Amer Lawn, JLN Marg');
  const [eventType, setEventType] = useState<EventType>('Wedding / Baraat');

  // Selected vendor IDs
  const [selectedVendorIds, setSelectedVendorIds] = useState<string[]>([
    businesses[0]?.id ?? '',
    businesses[1]?.id ?? '',
    businesses[2]?.id ?? '',
  ].filter(Boolean));

  const [completedPlan, setCompletedPlan] = useState<MultiServiceEventPlan | null>(
    null
  );

  const selectedBusinesses = businesses.filter((b) =>
    selectedVendorIds.includes(b.id)
  );

  const estimatedTotalBudget = selectedBusinesses.reduce(
    (sum, b) => sum + (b.startingPriceInr || 25000),
    0
  );

  const handleToggleVendor = (businessId: string) => {
    setSelectedVendorIds((prev) =>
      prev.includes(businessId)
        ? prev.filter((id) => id !== businessId)
        : [...prev, businessId]
    );
  };

  const handleBookAll = (e: FormEvent) => {
    e.preventDefault();
    if (selectedBusinesses.length === 0) return;

    const multiEventId = `evp_${Date.now()}`;
    const newBookings: Booking[] = selectedBusinesses.map((biz) => {
      const primaryPkg = biz.packages[0];
      return MarketplaceHelpers.createBookingRecord({
        customerId: currentUser?.id ?? 'guest_customer',
        customerName: currentUser?.fullName ?? 'Rohan Malhotra',
        customerPhone: currentUser?.phone ?? '+91 98112 45090',
        customerEmail: currentUser?.email,
        businessId: biz.id,
        businessName: biz.businessName,
        packageId: primaryPkg?.id ?? 'pkg_default',
        packageTitle: primaryPkg?.title ?? `${biz.businessName} Standard Package`,
        eventDate,
        eventLocation: eventLocation.trim(),
        district: biz.district,
        city,
        eventType,
        totalPriceInr: primaryPkg?.priceInr ?? biz.startingPriceInr,
        advanceInr: primaryPkg?.advanceInr ?? Math.round(biz.startingPriceInr * 0.25),
        status: 'pending',
        source: 'plan_your_event',
        multiEventId,
        notes: `Multi-service event booking for ${eventTitle}`,
        isSample: false,
      });
    });

    const eventPlan = MarketplaceHelpers.createMultiEventRecord({
      customerId: currentUser?.id ?? 'guest_customer',
      eventTitle: eventTitle.trim() || 'Grand Wedding Celebration',
      eventDate,
      district: city,
      city,
      eventLocation: eventLocation.trim(),
      eventType,
      selectedVendorIds,
      bookingIds: newBookings.map((b) => b.id),
      totalEstimatedBudget: newBookings.reduce((s, b) => s + b.totalPriceInr, 0),
    });

    onAddMultiEventBookings(eventPlan, newBookings);
    setCompletedPlan(eventPlan);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.planEventTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              {t.planEventSubtitle}
            </p>
          </div>
          <LanguageToggle
            language={language}
            onChange={onLanguageChange}
            variant="dark"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {completedPlan ? (
          <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0A1628]">
                  Event Plan Dispatched Successfully!
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Individual booking requests have been sent to all {completedPlan.selectedVendorIds.length} selected vendors. Each vendor will independently confirm your request.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Event Title</span>
                <span className="font-semibold text-[#0A1628]">{completedPlan.eventTitle}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Date & Venue</span>
                <span className="font-medium text-[#0A1628] text-right">
                  {completedPlan.eventDate} · {completedPlan.eventLocation}, {completedPlan.city}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Selected Vendors Dispatched</span>
                <span className="font-mono font-bold text-[#1D4ED8] tabular-nums">
                  {completedPlan.selectedVendorIds.length} Providers
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-3 border-t border-slate-200">
                <span className="font-semibold text-[#0A1628]">{t.estimatedBudget}</span>
                <span className="font-mono text-lg font-bold text-[#0A1628] tabular-nums">
                  {formatInr(completedPlan.totalEstimatedBudget)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('customer')}
                className="px-6 py-3 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                View in Event Dashboard
              </button>
              <button
                type="button"
                onClick={() => setCompletedPlan(null)}
                className="px-6 py-3 border border-slate-300 text-slate-700 hover:border-[#0A1628] text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Plan Another Event
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleBookAll}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Event Details & Vendor Checklist */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  Event Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.eventTitleLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.eventTypeLabel}
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value as EventType)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
                    >
                      {EVENT_TYPES.map((ev) => (
                        <option key={ev} value={ev}>
                          {ev}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.eventDateLabel}
                    </label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.cityLabel}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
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
                      {t.eventVenueLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Venue & locality"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              {/* Vendors Selection */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A1628]">
                    {t.selectVendorsPrompt}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select the verified wedding and event businesses you wish to include in this event.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {businesses.map((biz) => {
                    const selected = selectedVendorIds.includes(biz.id);
                    return (
                      <div
                        key={biz.id}
                        onClick={() => handleToggleVendor(biz.id)}
                        className={`border rounded-xl p-4 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          selected
                            ? 'border-[#2563EB] bg-blue-50/40 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                            <ImageWithFallback
                              src={biz.coverImage}
                              alt={biz.businessName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#1D4ED8] truncate">
                              {CATEGORY_LABELS[biz.primaryCategory][language]}
                            </div>
                            <h3 className="font-display font-bold text-sm text-[#0A1628] truncate">
                              {biz.businessName}
                            </h3>
                            <div className="text-xs font-mono font-bold text-slate-700 tabular-nums">
                              {formatInr(biz.startingPriceInr)}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                            selected
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-white border-slate-300 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Summary & Budget Box */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                Event Summary & Budget
              </h2>

              <div className="space-y-3">
                <div className="text-xs text-slate-500 font-semibold">
                  Selected Vendors ({selectedBusinesses.length}):
                </div>
                {selectedBusinesses.length === 0 ? (
                  <div className="text-xs text-rose-600">
                    Please select at least one vendor to book.
                  </div>
                ) : (
                  <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {selectedBusinesses.map((b) => (
                      <li
                        key={b.id}
                        className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200"
                      >
                        <span className="font-medium text-[#0A1628] truncate pr-2">
                          {b.businessName}
                        </span>
                        <span className="font-mono font-bold text-slate-700 tabular-nums shrink-0">
                          {formatInr(b.startingPriceInr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
                <span className="font-semibold text-slate-700">
                  {t.estimatedBudget}
                </span>
                <span className="font-mono text-xl font-bold text-[#0A1628] tabular-nums">
                  {formatInr(estimatedTotalBudget)}
                </span>
              </div>

              <button
                type="submit"
                disabled={selectedBusinesses.length === 0}
                className="w-full py-3 px-4 min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t.bookAllSelectedVendors}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
