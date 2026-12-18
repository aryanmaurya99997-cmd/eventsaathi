import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Info,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { CITIES, TRANSLATIONS } from '../i18n/translations';
import { formatInr, MarketplaceHelpers } from '../services/marketplaceService';
import {
  Booking,
  BookingStatus,
  DjBusiness,
  EventType,
  Language,
  ScreenId,
  UserAccount,
} from '../types/marketplace';
import { LanguageToggle } from './LanguageToggle';

interface BookingPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  businesses: DjBusiness[];
  initialBusinessId?: string;
  initialPackageId?: string;
  currentUser: UserAccount | null;
  onSubmitBooking: (booking: Booking) => void;
  onNavigate: (screen: ScreenId) => void;
}

const EVENT_TYPES: EventType[] = [
  'Wedding / Baraat',
  'Sangeet / Mehndi',
  'Reception',
  'Corporate Event',
  'Birthday / Private Party',
  'College Fest / Garba',
];

export function BookingPage({
  language,
  onLanguageChange,
  businesses,
  initialBusinessId,
  initialPackageId,
  currentUser,
  onSubmitBooking,
  onNavigate,
}: BookingPageProps) {
  const t = TRANSLATIONS[language];

  const [selectedBizId, setSelectedBizId] = useState(
    initialBusinessId || businesses[0]?.id || ''
  );
  const selectedBusiness =
    businesses.find((b) => b.id === selectedBizId) ?? businesses[0];

  const [selectedPkgId, setSelectedPkgId] = useState(
    initialPackageId || selectedBusiness?.packages[0]?.id || ''
  );

  useEffect(() => {
    if (initialBusinessId) {
      setSelectedBizId(initialBusinessId);
    }
  }, [initialBusinessId]);

  useEffect(() => {
    if (initialPackageId) {
      setSelectedPkgId(initialPackageId);
    } else if (
      selectedBusiness &&
      !selectedBusiness.packages.some((p) => p.id === selectedPkgId)
    ) {
      setSelectedPkgId(selectedBusiness.packages[0]?.id ?? '');
    }
  }, [selectedBizId, initialPackageId, selectedBusiness, selectedPkgId]);

  const selectedPackage =
    selectedBusiness?.packages.find((p) => p.id === selectedPkgId) ??
    selectedBusiness?.packages[0];

  const [customerName, setCustomerName] = useState(
    currentUser?.fullName || ''
  );
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [eventDate, setEventDate] = useState('2026-12-30');
  const [city, setCity] = useState(selectedBusiness?.city || 'Jaipur');
  const [eventLocation, setEventLocation] = useState('');
  const [eventType, setEventType] = useState<EventType>('Sangeet / Mehndi');
  const [notes, setNotes] = useState('');

  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(null);

  const packagePrice = selectedPackage?.priceInr ?? 0;
  const advanceAmount = selectedPackage?.advanceInr ?? 0;
  const balanceAmount = Math.max(0, packagePrice - advanceAmount);
  const currentStatus: BookingStatus = submittedBooking
    ? submittedBooking.status
    : 'draft';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedBusiness || !selectedPackage) return;

    const record = MarketplaceHelpers.createBookingRecord({
      customerId: currentUser?.id ?? 'guest_customer',
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      businessId: selectedBusiness.id,
      businessName: selectedBusiness.businessName,
      packageId: selectedPackage.id,
      packageTitle: selectedPackage.title,
      eventDate,
      eventLocation: eventLocation.trim(),
      district: selectedBusiness.district,
      city,
      eventType,
      totalPriceInr: selectedPackage.priceInr,
      advanceInr: selectedPackage.advanceInr,
      status: 'pending',
      source: 'online_request',
      notes: notes.trim() || undefined,
      isSample: false,
    });

    onSubmitBooking(record);
    setSubmittedBooking(record);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.bookingPageTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              {t.bookingPageSubtitle}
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
        {submittedBooking ? (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <div>
                <div className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                  Ref: {submittedBooking.bookingCode}
                </div>
                <h2 className="font-display text-xl font-bold text-[#0A1628] mt-0.5">
                  {t.bookingConfirmedBanner}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  The DJ Business Owner can review and accept this request directly inside the DJ Owner Dashboard.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.selectedBusiness}</span>
                <span className="font-semibold text-[#0A1628]">
                  {submittedBooking.businessName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.selectedPackage}</span>
                <span className="font-semibold text-[#0A1628]">
                  {submittedBooking.packageTitle}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.eventDate}</span>
                <span className="font-mono font-semibold text-[#0A1628] tabular-nums">
                  {submittedBooking.eventDate}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.eventLocation}</span>
                <span className="font-medium text-[#0A1628] text-right">
                  {submittedBooking.eventLocation}, {submittedBooking.city}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-slate-200">
                <span className="text-slate-500">{t.packagePrice}</span>
                <span className="font-mono font-bold text-[#0A1628] tabular-nums">
                  {formatInr(submittedBooking.totalPriceInr)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.bookingAdvance}</span>
                <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                  {formatInr(submittedBooking.advanceInr)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">{t.bookingStatusLabel}</span>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  {t.pending}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('customer')}
                className="px-5 py-2.5 min-h-[44px] bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                View in Customer Dashboard
              </button>
              <button
                type="button"
                onClick={() => setSubmittedBooking(null)}
                className="px-5 py-2.5 min-h-[44px] border border-slate-300 text-slate-700 hover:border-[#0A1628] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Create Another Booking
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Customer & Event Form */}
            <div className="lg:col-span-8 space-y-6">
              {/* Customer Details */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.customerDetails}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Rohan Malhotra"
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
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98112 45090"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.emailAddress}
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="optional@email.in"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.eventDetails}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.eventDate}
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
                      {t.eventType}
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

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.eventLocation}
                  </label>
                  <div className="flex items-center gap-2 px-3 border border-slate-200 rounded-lg focus-within:border-[#2563EB]">
                    <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="e.g. Fairmont Banquet Lawn, Kukas Road"
                      className="w-full py-2.5 text-sm bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Business & Package Selection */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.selectedPackage}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.selectedBusiness}
                    </label>
                    <select
                      value={selectedBusiness?.id ?? ''}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setSelectedBizId(nextId);
                        const nextBiz = businesses.find((b) => b.id === nextId);
                        if (nextBiz) {
                          setCity(nextBiz.city);
                          setSelectedPkgId(nextBiz.packages[0]?.id ?? '');
                        }
                      }}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
                    >
                      {businesses.map((biz) => (
                        <option key={biz.id} value={biz.id}>
                          {biz.businessName} ({biz.city})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.selectedPackage}
                    </label>
                    <select
                      value={selectedPackage?.id ?? ''}
                      onChange={(e) => setSelectedPkgId(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
                    >
                      {selectedBusiness?.packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} — {formatInr(pkg.priceInr)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedPackage && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 space-y-1.5">
                    <div className="font-semibold text-[#0A1628]">
                      Included Equipment ({selectedPackage.durationHours} hrs):
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {selectedPackage.equipmentIncluded.map((eq) => (
                        <li key={eq}>• {eq}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Special Instructions / Song Cues (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Power backup notes, entry timings, soundcheck window..."
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Price, Advance & Status Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  {t.priceBreakdown}
                </h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                  {t[currentStatus]}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">{t.packagePrice}</span>
                  <span className="font-mono font-bold text-[#0A1628] tabular-nums">
                    {formatInr(packagePrice)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">{t.bookingAdvance}</span>
                  <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                    {formatInr(advanceAmount)}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pt-3 border-t border-slate-200">
                  <span className="font-semibold text-[#0A1628]">
                    {t.balanceAtEvent}
                  </span>
                  <span className="font-mono font-bold text-[#0A1628] tabular-nums">
                    {formatInr(balanceAmount)}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-blue-50/70 border border-blue-100 rounded-xl flex items-start gap-2.5 text-xs text-slate-700">
                <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <span>{t.noOnlinePaymentNote}</span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-2 text-xs text-slate-600">
                <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  {t.bookingStatusLabel}: <strong>{t.draft}</strong> →{' '}
                  <strong>{t.pending}</strong>
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t.submitBookingRequest}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
