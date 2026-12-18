import {
  Camera,
  CheckCircle,
  ChefHat,
  Disc3,
  Flame,
  Flower2,
  Gift,
  HardHat,
  Headphones,
  Home,
  Layers,
  Lightbulb,
  MapPin,
  PartyPopper,
  Search,
  Shield,
  Sparkles,
  Speaker,
  Star,
  Tent,
  Truck,
  Users,
  Utensils,
  Wrench,
  Zap,
} from 'lucide-react';
import { POPULAR_SERVICES, IMG_HERO_STAGE } from '../data/sampleData';
import { UP_DISTRICTS } from '../data/upDistricts';
import { CATEGORY_LABELS, TRANSLATIONS } from '../i18n/translations';
import { formatInr } from '../services/marketplaceService';
import {
  DjBusiness,
  Language,
  ScreenId,
  ServiceCategory,
  ServicePackage,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';

interface HomePageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  businesses: DjBusiness[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedDistrict: string;
  onDistrictChange: (district: string) => void;
  selectedCategory: ServiceCategory | 'all';
  onCategoryChange: (cat: ServiceCategory | 'all') => void;
  onSelectBusiness: (business: DjBusiness) => void;
  onBookPackage: (business: DjBusiness, pkg: ServicePackage) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenShareModal: () => void;
  onSelectDistrictPage: (district: string) => void;
}

const ALL_CATEGORIES: ServiceCategory[] = [
  'dj_and_sound',
  'tent_and_pandal',
  'catering',
  'cook_and_halwai',
  'wedding_decoration',
  'flower_decoration',
  'stage_decoration',
  'lighting_services',
  'waiter_staff',
  'event_labour',
  'photography',
  'makeup_artist',
  'mehndi_artist',
  'event_planner',
  'generator_electricity',
  'ac_cooler_rental',
  'chairs_tables',
  'wedding_vehicles',
  'security_guards',
  'cleaning_services',
  'water_supply',
  'other_services',
];

const POPULAR_UP_DISTRICTS = [
  'Lucknow',
  'Varanasi',
  'Prayagraj',
  'Agra',
  'Pratapgarh',
  'Kanpur Nagar',
  'Gorakhpur',
  'Meerut',
  'Ghaziabad',
  'Ayodhya',
];

function getCategoryIcon(cat: ServiceCategory) {
  switch (cat) {
    case 'dj_and_sound':
      return <Speaker className="w-5 h-5" />;
    case 'tent_and_pandal':
      return <Tent className="w-5 h-5" />;
    case 'catering':
      return <Utensils className="w-5 h-5" />;
    case 'cook_and_halwai':
      return <ChefHat className="w-5 h-5" />;
    case 'wedding_decoration':
      return <PartyPopper className="w-5 h-5" />;
    case 'flower_decoration':
      return <Flower2 className="w-5 h-5" />;
    case 'stage_decoration':
      return <Sparkles className="w-5 h-5" />;
    case 'lighting_services':
      return <Lightbulb className="w-5 h-5" />;
    case 'waiter_staff':
      return <Users className="w-5 h-5" />;
    case 'event_labour':
      return <HardHat className="w-5 h-5" />;
    case 'photography':
      return <Camera className="w-5 h-5" />;
    case 'makeup_artist':
      return <Gift className="w-5 h-5" />;
    case 'mehndi_artist':
      return <Flame className="w-5 h-5" />;
    case 'event_planner':
      return <Layers className="w-5 h-5" />;
    case 'generator_electricity':
      return <Zap className="w-5 h-5" />;
    case 'ac_cooler_rental':
      return <Wrench className="w-5 h-5" />;
    case 'chairs_tables':
      return <Home className="w-5 h-5" />;
    case 'wedding_vehicles':
      return <Truck className="w-5 h-5" />;
    case 'security_guards':
      return <Shield className="w-5 h-5" />;
    case 'cleaning_services':
      return <CheckCircle className="w-5 h-5" />;
    case 'water_supply':
      return <Disc3 className="w-5 h-5" />;
    default:
      return <Headphones className="w-5 h-5" />;
  }
}

export function HomePage({
  language,
  onLanguageChange,
  businesses,
  searchQuery,
  onSearchChange,
  selectedDistrict,
  onDistrictChange,
  selectedCategory,
  onCategoryChange,
  onSelectBusiness,
  onBookPackage,
  onNavigate,
  onOpenShareModal,
  onSelectDistrictPage,
}: HomePageProps) {
  const t = TRANSLATIONS[language];

  const filteredBusinesses = businesses.filter((biz) => {
    const selDist = (selectedDistrict || 'all').toLowerCase();
    const bizDist = (biz?.district || '').toLowerCase();
    const matchesDistrict =
      selDist === 'all districts' ||
      selDist === 'all' ||
      bizDist === selDist ||
      (biz?.serviceCoverageDistricts || []).some(
        (d) => (d || '').toLowerCase() === selDist
      );
    const matchesCategory =
      selectedCategory === 'all' || (biz?.categories || []).includes(selectedCategory);
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesQuery =
      !q ||
      (biz?.businessName || '').toLowerCase().includes(q) ||
      (biz?.tagline || '').toLowerCase().includes(q) ||
      bizDist.includes(q) ||
      (biz?.city || '').toLowerCase().includes(q) ||
      (biz?.packages || []).some((p) => (p?.title || '').toLowerCase().includes(q));
    return matchesDistrict && matchesCategory && matchesQuery;
  });

  const handleBookPopular = (businessId: string, packageId: string) => {
    const biz = businesses.find((b) => b.id === businessId) ?? businesses[0];
    const pkg =
      biz.packages.find((p) => p.id === packageId) ?? biz.packages[0];
    if (biz && pkg) {
      onBookPackage(biz, pkg);
    }
  };

  return (
    <div className="bg-white pb-24 md:pb-12">
      {/* Hero Section */}
      <section className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <p className="text-xs md:text-sm font-medium text-blue-300 tracking-wide">
              EventSaathi · Uttar Pradesh Exclusive
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenShareModal}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {t.shareAppBtn}
              </button>
              <LanguageToggle
                language={language}
                onChange={onLanguageChange}
                variant="dark"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.12] max-w-2xl"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {t.heroTitle}
              </h1>
              <p className="mt-4 text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl">
                {t.heroSubtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('plan_event')}
                  className="px-6 py-3 bg-[#2563EB] hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-900/30 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  ✨ {t.planYourEventBtn}
                </button>
              </div>

              {/* Search & UP District Selector Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('featured-vendors');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 bg-white rounded-xl p-2 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3 min-h-[44px]">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                    className="w-full text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                  />
                </div>

                <div className="h-px sm:h-7 sm:w-px bg-slate-200 shrink-0" />

                <div className="flex items-center gap-2 px-3 min-h-[44px] sm:w-56">
                  <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <select
                    value={selectedDistrict}
                    onChange={(e) => onDistrictChange(e.target.value)}
                    aria-label={t.selectDistrict}
                    className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="All Districts">All 75 UP Districts</option>
                    {UP_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 min-h-[44px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.searchBtn}
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 min-h-[240px] lg:min-h-[320px] flex-1">
                <ImageWithFallback
                  src={IMG_HERO_STAGE}
                  alt="EventSaathi Uttar Pradesh Wedding Marketplace"
                  fallbackTitle="EventSaathi UP Production"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-blue-100">
                  <span>All 75 UP Districts · Multi-District Coverage · Verified</span>
                  <span className="font-mono tabular-nums text-white font-semibold">
                    Uttar Pradesh, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular UP Districts Quick Bar */}
      <div className="bg-slate-100 border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
            Top UP Districts:
          </span>
          {POPULAR_UP_DISTRICTS.map((dist) => (
            <button
              key={dist}
              type="button"
              onClick={() => onSelectDistrictPage(dist)}
              className="px-3 py-1 bg-white hover:bg-[#2563EB] hover:text-white text-slate-700 border border-slate-200 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              /up/{(dist || '').toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Section 1: All 22 Event Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-xl md:text-2xl font-bold text-[#0A1628]">
            {t.browseCategories}
          </h2>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              {t.allCategories}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {ALL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(active ? 'all' : cat)}
                className={`text-left p-3.5 rounded-xl border transition-all min-h-[96px] flex flex-col justify-between cursor-pointer ${
                  active
                    ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-md'
                    : 'bg-white text-[#0A1628] border-slate-200 hover:border-[#2563EB] hover:bg-slate-50/70'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-blue-50 text-[#1D4ED8]'
                  }`}
                >
                  {getCategoryIcon(cat)}
                </span>
                <div className="mt-2">
                  <div className="font-display font-semibold text-xs leading-snug">
                    {CATEGORY_LABELS[cat][language]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Featured Vendors */}
      <section
        id="featured-vendors"
        className="max-w-7xl mx-auto px-4 sm:px-6 pb-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0A1628]">
              {t.featuredBusinesses}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.featuredSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('customer')}
            className="text-sm font-semibold text-[#1D4ED8] hover:text-[#0A1628] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.navExplore} →
          </button>
        </div>

        {filteredBusinesses.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-10 text-center bg-slate-50">
            <p className="text-sm text-slate-600 mb-3">
              No verified vendors matched "{searchQuery}" in {selectedDistrict}.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onDistrictChange('All Districts');
                onCategoryChange('all');
              }}
              className="px-4 py-2 bg-[#0A1628] text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((biz) => {
              const primaryPkg = biz.packages[0];
              return (
                <article
                  key={biz.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                      <ImageWithFallback
                        src={biz.coverImage}
                        alt={biz.businessName}
                        fallbackTitle={biz.businessName}
                        className="w-full h-full object-cover"
                      />
                      {biz.verified && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0A1628]/85 text-blue-300 text-xs font-semibold inline-flex items-center gap-1 backdrop-blur-sm">
                          ✓ Verified UP Vendor
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                        <span className="font-medium text-[#1D4ED8]">
                          {CATEGORY_LABELS[biz.primaryCategory][language]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{biz.district}, UP</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-700 font-semibold tabular-nums">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          {biz.rating.toFixed(1)}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#0A1628]">
                        {biz.businessName}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {biz.tagline}
                      </p>

                      <div className="mt-2 text-[11px] text-blue-700 font-medium">
                        Covers: {(biz.serviceCoverageDistricts || []).join(', ')}
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                        <div>
                          <span className="text-xs text-slate-500">
                            {t.startingFrom}
                          </span>
                          <div className="font-mono text-base font-bold text-[#0A1628] tabular-nums">
                            {formatInr(biz.startingPriceInr)}
                          </div>
                        </div>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {biz.eventsCompleted} {t.eventsLabel} · {biz.packages.length}{' '}
                          {t.packagesLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectBusiness(biz)}
                      className="py-2.5 px-3 min-h-[44px] border border-slate-300 hover:border-[#0A1628] text-[#0A1628] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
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
                      className="py-2.5 px-3 min-h-[44px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.bookNow}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#0A1628] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-24 md:pb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Logo variant="dark" />
            <p className="text-xs text-slate-400 mt-2">{t.brandTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <button
              type="button"
              onClick={() => onNavigate('customer')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.customerDashTitle}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('plan_event')}
              className="hover:text-white transition-colors cursor-pointer text-blue-300"
            >
              {t.navPlanEvent}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('owner')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.ownerDashTitle}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('worker')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.workerDashTitle}
            </button>
          </div>

          <LanguageToggle
            language={language}
            onChange={onLanguageChange}
            variant="dark"
          />
        </div>
      </footer>
    </div>
  );
}
