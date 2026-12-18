import { ChangeEvent, FormEvent, useState } from 'react';
import {
  CalendarPlus,
  Check,
  FileText,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { UP_DISTRICTS } from '../data/upDistricts';
import { CATEGORY_LABELS, TRANSLATIONS } from '../i18n/translations';
import { formatInr, MarketplaceHelpers } from '../services/marketplaceService';
import {
  Booking,
  BookingStatus,
  DjBusiness,
  EventType,
  Language,
  MediaItem,
  ScreenId,
  ServiceCategory,
  ServicePackage,
  UserAccount,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';

interface DjOwnerDashboardProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserAccount | null;
  business: DjBusiness;
  bookings: Booking[];
  onUpdateBusiness: (updated: DjBusiness) => void;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  onAddBooking: (booking: Booking) => void;
  onNavigate: (screen: ScreenId) => void;
}

type OwnerTab = 'bookings' | 'packages' | 'media' | 'profile' | 'verification';

const EVENT_TYPES: EventType[] = [
  'Wedding / Baraat',
  'Sangeet / Mehndi',
  'Reception',
  'Corporate Event',
  'Birthday / Private Party',
  'Anniversary / Shagun',
  'College Fest / Garba',
];

export function DjOwnerDashboard({
  language,
  onLanguageChange,
  currentUser,
  business,
  bookings,
  onUpdateBusiness,
  onUpdateBookingStatus,
  onAddBooking,
  onNavigate,
}: DjOwnerDashboardProps) {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<OwnerTab>('bookings');

  // Business profile form state
  const [bizName, setBizName] = useState(business.businessName);
  const [tagline, setTagline] = useState(business.tagline);
  const [contactPhone, setContactPhone] = useState(business.contactPhone);
  const [district, setDistrict] = useState(business.district);
  const [areaAddress, setAreaAddress] = useState(business.areaAddress);
  const [pincode, setPincode] = useState(business.pincode ?? '226001');
  const [coverage, setCoverage] = useState<string[]>(
    business.serviceCoverageDistricts ?? [business.district]
  );
  const [description, setDescription] = useState(business.description);
  const [profileSaved, setProfileSaved] = useState(false);

  // Verification form state
  const [docName, setDocName] = useState('');

  // Add package form state
  const [pkgTitle, setPkgTitle] = useState('');
  const [pkgCategory, setPkgCategory] = useState<ServiceCategory>(
    business.primaryCategory
  );
  const [pkgPrice, setPkgPrice] = useState('25000');
  const [pkgAdvance, setPkgAdvance] = useState('6000');
  const [pkgHours, setPkgHours] = useState('6');
  const [pkgEquipment, setPkgEquipment] = useState(
    'Professional equipment, Setup, Professional Crew'
  );
  const [pkgDesc, setPkgDesc] = useState('');

  // Media upload state
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaType, setMediaType] = useState<'photo' | 'video'>('photo');
  const [mediaTag, setMediaTag] = useState('Wedding Setup');
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState('');

  // Offline booking modal state
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offCustomer, setOffCustomer] = useState('');
  const [offPhone, setOffPhone] = useState('');
  const [offDate, setOffDate] = useState('2026-12-29');
  const [offLocation, setOffLocation] = useState('');
  const [offEventType, setOffEventType] = useState<EventType>('Wedding / Baraat');
  const [offPkgId, setOffPkgId] = useState(business.packages[0]?.id ?? '');
  const [offPrice, setOffPrice] = useState(
    String(business.packages[0]?.priceInr ?? 25000)
  );
  const [offAdvance, setOffAdvance] = useState(
    String(business.packages[0]?.advanceInr ?? 6000)
  );

  const ownerBookings = bookings.filter((b) => b.businessId === business.id);
  const pendingCount = ownerBookings.filter((b) => b.status === 'pending').length;
  const confirmedCount = ownerBookings.filter((b) => b.status === 'confirmed').length;
  const confirmedRevenue = ownerBookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPriceInr, 0);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateBusiness({
      ...business,
      businessName: bizName.trim() || business.businessName,
      tagline: tagline.trim() || business.tagline,
      contactPhone: contactPhone.trim() || business.contactPhone,
      district,
      city: district,
      areaAddress: areaAddress.trim() || business.areaAddress,
      pincode: pincode.trim() || '226001',
      serviceCoverageDistricts: coverage.length > 0 ? coverage : [district],
      description: description.trim() || business.description,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const toggleCoverageDistrict = (dist: string) => {
    setCoverage((prev) =>
      prev.includes(dist)
        ? prev.filter((d) => d !== dist)
        : [...prev, dist]
    );
  };

  const handleSubmitVerification = (e: FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    onUpdateBusiness({
      ...business,
      verificationStatus: 'pending',
      documentsSubmitted: [...business.documentsSubmitted, docName.trim()],
    });
    setDocName('');
  };

  const handleAddPackage = (e: FormEvent) => {
    e.preventDefault();
    if (!pkgTitle.trim()) return;
    const newPkg: ServicePackage = MarketplaceHelpers.createPackageRecord(
      business.id,
      {
        title: pkgTitle.trim(),
        category: pkgCategory,
        priceInr: Math.max(500, Number(pkgPrice) || 25000),
        advanceInr: Math.max(0, Number(pkgAdvance) || 5000),
        durationHours: Math.max(1, Number(pkgHours) || 5),
        equipmentIncluded: pkgEquipment
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        description:
          pkgDesc.trim() ||
          'Custom service package configured via Vendor Owner Dashboard.',
      }
    );
    const updatedPackages = [newPkg, ...business.packages];
    const minPrice = Math.min(...updatedPackages.map((p) => p.priceInr));
    onUpdateBusiness({
      ...business,
      packages: updatedPackages,
      startingPriceInr: minPrice,
    });
    setPkgTitle('');
    setPkgDesc('');
  };

  const handleRemovePackage = (pkgId: string) => {
    if (business.packages.length <= 1) return;
    const updated = business.packages.filter((p) => p.id !== pkgId);
    onUpdateBusiness({
      ...business,
      packages: updated,
      startingPriceInr: Math.min(...updated.map((p) => p.priceInr)),
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setMediaPreviewUrl(objectUrl);
    setMediaType(file.type.startsWith('video/') ? 'video' : 'photo');
    if (!mediaTitle) {
      setMediaTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleAddMedia = (e: FormEvent) => {
    e.preventDefault();
    const fallbackUrl = business.coverImage;
    const newMedia: MediaItem = MarketplaceHelpers.createMediaRecord(
      business.id,
      {
        type: mediaType,
        url: mediaPreviewUrl || fallbackUrl,
        thumbnailUrl: mediaType === 'video' ? business.coverImage : undefined,
        title: mediaTitle.trim() || 'Wedding Event Highlight',
        durationLabel: mediaType === 'video' ? '0:45' : undefined,
        eventTag: mediaTag.trim() || `${business.district} Event`,
      }
    );
    onUpdateBusiness({
      ...business,
      media: [newMedia, ...business.media],
    });
    setMediaTitle('');
    setMediaPreviewUrl('');
  };

  const handleAddOfflineBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!offCustomer.trim() || !offLocation.trim()) return;
    const chosenPkg =
      business.packages.find((p) => p.id === offPkgId) ?? business.packages[0];
    const newBooking = MarketplaceHelpers.createBookingRecord({
      customerId: 'offline_walkin',
      customerName: `${offCustomer.trim()} (Offline)`,
      customerPhone: offPhone.trim() || '+91 98000 00000',
      businessId: business.id,
      businessName: business.businessName,
      packageId: chosenPkg?.id ?? 'custom',
      packageTitle: chosenPkg?.title ?? 'Custom Setup',
      eventDate: offDate,
      eventLocation: offLocation.trim(),
      district: business.district,
      city: business.district,
      eventType: offEventType,
      totalPriceInr: Number(offPrice) || 25000,
      advanceInr: Number(offAdvance) || 5000,
      status: 'confirmed',
      source: 'offline_manual',
      notes: 'Manually added by UP Business Owner',
    });
    onAddBooking(newBooking);
    setOffCustomer('');
    setOffPhone('');
    setOffLocation('');
    setShowOfflineModal(false);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-300 font-medium mb-1 flex items-center gap-1.5">
              <span>{business.businessName} · {business.district}, UP</span>
              {business.verified && <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />}
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {t.ownerDashTitle}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              {t.ownerDashSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-white/10 text-xs font-mono rounded-lg text-blue-200">
              {t.referralCodeLabel}: <strong>{business.referralCode}</strong>
            </span>
            <LanguageToggle language={language} onChange={onLanguageChange} variant="dark" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Pending Requests</div>
            <div className="font-display text-2xl font-bold text-[#0A1628] tabular-nums mt-1">
              {pendingCount}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Confirmed Orders</div>
            <div className="font-display text-2xl font-bold text-[#0A1628] tabular-nums mt-1">
              {confirmedCount}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Total Earnings</div>
            <div className="font-mono text-2xl font-bold text-[#1D4ED8] tabular-nums mt-1">
              {formatInr(confirmedRevenue + business.earningsTotal)}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Verification Status</div>
            <div className="font-display text-sm font-bold mt-1 text-emerald-700">
              {business.verified ? '✓ Verified UP Provider' : '⏳ Pending Review'}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center p-1 bg-white border border-slate-200 rounded-lg gap-1">
            {(
              [
                ['bookings', t.tabOverviewBookings],
                ['packages', t.tabPackagesPricing],
                ['media', t.tabPhotosVideos],
                ['profile', t.tabBusinessProfile],
                ['verification', t.tabVerification],
              ] as Array<[OwnerTab, string]>
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tabId
                    ? 'bg-[#0A1628] text-white'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowOfflineModal(true)}
            className="px-4 py-2.5 min-h-[42px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            {t.addOfflineBooking}
          </button>
        </div>

        {/* Tab 1: Bookings */}
        {activeTab === 'bookings' && (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.tabOverviewBookings}
              </h2>
            </div>

            <div className="divide-y divide-slate-200">
              {ownerBookings.map((bkg) => (
                <div
                  key={bkg.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0A1628] tabular-nums">
                        {bkg.bookingCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{bkg.district}, UP</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0A1628]">
                      {bkg.customerName} — {bkg.packageTitle}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="tabular-nums">{bkg.eventDate}</span>
                      <span>{bkg.eventType}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {bkg.eventLocation}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 justify-between lg:justify-end shrink-0">
                    <div className="text-left lg:text-right">
                      <div className="font-mono text-base font-bold text-[#0A1628] tabular-nums">
                        {formatInr(bkg.totalPriceInr)}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        Advance {formatInr(bkg.advanceInr)}
                      </div>
                    </div>

                    {bkg.status === 'pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(bkg.id, 'confirmed')}
                          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          {t.acceptOrder}
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(bkg.id, 'rejected')}
                          className="px-3.5 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          {t.rejectOrder}
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-md border ${
                          bkg.status === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : bkg.status === 'rejected'
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {t[bkg.status]}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Packages */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddPackage}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.addNewPackage}
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Package Title
                </label>
                <input
                  type="text"
                  required
                  value={pkgTitle}
                  onChange={(e) => setPkgTitle(e.target.value)}
                  placeholder="e.g. Premium UP Wedding Package"
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={pkgCategory}
                    onChange={(e) => setPkgCategory(e.target.value as ServiceCategory)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {business.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat][language]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Duration (Hours)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={48}
                    value={pkgHours}
                    onChange={(e) => setPkgHours(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Package Price (₹)
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={500}
                    value={pkgPrice}
                    onChange={(e) => setPkgPrice(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Advance (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={pkgAdvance}
                    onChange={(e) => setPkgAdvance(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Equipment / Items Included
                </label>
                <input
                  type="text"
                  value={pkgEquipment}
                  onChange={(e) => setPkgEquipment(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {t.addNewPackage}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {business.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#2563EB]">
                      {CATEGORY_LABELS[pkg.category][language]} · {pkg.durationHours} hrs
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0A1628] mt-0.5">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{pkg.description}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="font-mono text-lg font-bold text-[#0A1628] tabular-nums">
                        {formatInr(pkg.priceInr)}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        Advance {formatInr(pkg.advanceInr)}
                      </div>
                    </div>
                    {business.packages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePackage(pkg.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg border border-slate-200 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Media */}
        {activeTab === 'media' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddMedia}
              className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.uploadMediaTitle}
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Choose File from Device
                </label>
                <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:border-[#2563EB] cursor-pointer bg-slate-50">
                  <Upload className="w-4 h-4" />
                  <span>Upload Media File</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={mediaTitle}
                  onChange={(e) => setMediaTitle(e.target.value)}
                  placeholder="e.g. Lucknow Wedding Setup"
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {business.media.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-slate-900 relative">
                    <ImageWithFallback
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-slate-500">{item.eventTag}</div>
                    <h3 className="font-semibold text-sm text-[#0A1628] mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Profile & Multi-District Service Coverage */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-white border border-slate-200 rounded-2xl p-6 max-w-3xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.tabBusinessProfile}
              </h2>
              {profileSaved && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">
                  Saved
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Number
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary UP District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {UP_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Locality / Address
                </label>
                <input
                  type="text"
                  value={areaAddress}
                  onChange={(e) => setAreaAddress(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PIN Code
                </label>
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            {/* Multi-District Coverage */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-semibold text-slate-700">
                {t.serviceCoverageLabel} (Select districts where you provide services)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-44 overflow-y-auto p-3 border border-slate-200 rounded-lg bg-slate-50">
                {UP_DISTRICTS.map((d) => {
                  const checked = coverage.includes(d);
                  return (
                    <label
                      key={d}
                      onClick={() => toggleCoverageDistrict(d)}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer select-none transition-colors ${
                        checked
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        className="hidden"
                      />
                      <span className="truncate">{d}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0A1628] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              {t.saveProfile}
            </button>
          </form>
        )}

        {/* Tab 5: Verification */}
        {activeTab === 'verification' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-[#0A1628]">
                  UP Vendor Verification & KYC Status
                </h2>
                <p className="text-xs text-slate-500">
                  Status: <strong className="text-emerald-700">{business.verified ? 'Verified UP Provider' : 'Pending Review'}</strong>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-700">Submitted Documents:</div>
              <div className="space-y-2">
                {business.documentsSubmitted.map((d) => (
                  <div key={d} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      {d}
                    </span>
                    <span className="text-emerald-700 font-semibold">Verified</span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmitVerification} className="pt-4 border-t border-slate-200 space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Upload KYC Document (GST, PAN, Aadhar)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. UP_GST_Cert.pdf"
                  className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg shrink-0 cursor-pointer"
                >
                  {t.submitVerification}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Offline Booking Modal */}
      {showOfflineModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleAddOfflineBooking}
            className="bg-white w-full max-w-lg rounded-t-3xl md:rounded-2xl p-6 space-y-4 border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                {t.addOfflineBooking}
              </h2>
              <button
                type="button"
                onClick={() => setShowOfflineModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={offCustomer}
                  onChange={(e) => setOffCustomer(e.target.value)}
                  placeholder="Client full name"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={offPhone}
                  onChange={(e) => setOffPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.eventDate}
                </label>
                <input
                  type="date"
                  required
                  value={offDate}
                  onChange={(e) => setOffDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.eventType}
                </label>
                <select
                  value={offEventType}
                  onChange={(e) => setOffEventType(e.target.value as EventType)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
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
              <input
                type="text"
                required
                value={offLocation}
                onChange={(e) => setOffLocation(e.target.value)}
                placeholder="Venue name & locality"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.selectedPackage}
              </label>
              <select
                value={offPkgId}
                onChange={(e) => {
                  const id = e.target.value;
                  setOffPkgId(id);
                  const found = business.packages.find((p) => p.id === id);
                  if (found) {
                    setOffPrice(String(found.priceInr));
                    setOffAdvance(String(found.advanceInr));
                  }
                }}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                {business.packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({formatInr(p.priceInr)})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Total Agreed Price (₹)
                </label>
                <input
                  type="number"
                  value={offPrice}
                  onChange={(e) => setOffPrice(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Advance Received (₹)
                </label>
                <input
                  type="number"
                  value={offAdvance}
                  onChange={(e) => setOffAdvance(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowOfflineModal(false)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 border border-slate-200 rounded-lg cursor-pointer"
              >
                {t.close}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Save Offline Booking
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
