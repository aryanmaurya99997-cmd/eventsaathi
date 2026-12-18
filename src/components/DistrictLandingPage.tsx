import {
  MapPin,
  Star,
} from 'lucide-react';
import { CATEGORY_LABELS, TRANSLATIONS } from '../i18n/translations';
import { formatInr } from '../services/marketplaceService';
import {
  DjBusiness,
  Language,
  ScreenId,
  ServicePackage,
  WorkerProfile,
} from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';
import { LanguageToggle } from './LanguageToggle';

interface DistrictLandingPageProps {
  districtName: string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  businesses: DjBusiness[];
  workers: Record<string, WorkerProfile>;
  onSelectBusiness: (business: DjBusiness) => void;
  onBookPackage: (business: DjBusiness, pkg: ServicePackage) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function DistrictLandingPage({
  districtName,
  language,
  onLanguageChange,
  businesses,
  workers,
  onSelectBusiness,
  onBookPackage,
  onNavigate,
}: DistrictLandingPageProps) {
  const t = TRANSLATIONS[language];

  const districtBusinesses = businesses.filter(
    (b) =>
      b.district.toLowerCase() === districtName.toLowerCase() ||
      (b.serviceCoverageDistricts || []).some(
        (d) => d.toLowerCase() === districtName.toLowerCase()
      )
  );

  const districtWorkers = Object.values(workers).filter(
    (w) =>
      w.district.toLowerCase() === districtName.toLowerCase() ||
      (w.serviceDistricts || []).some(
        (d) => d.toLowerCase() === districtName.toLowerCase()
      )
  );

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] pb-24 md:pb-12">
      {/* Header */}
      <div className="bg-[#0A1628] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-300 font-medium mb-1">
              Uttar Pradesh District Hub · /up/{districtName.toLowerCase()}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Wedding & Event Services in {districtName}
            </h1>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl">
              Book verified DJ businesses, caterers, tent houses, decorators, makeup artists, and event crew in {districtName}, Uttar Pradesh.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              ← Back to All UP
            </button>
            <LanguageToggle language={language} onChange={onLanguageChange} variant="dark" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-10">
        {/* Vendors Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#0A1628]">
              Verified Wedding Vendors in {districtName} ({districtBusinesses.length})
            </h2>
          </div>

          {districtBusinesses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
              No specific vendors currently listed for {districtName}. Explore adjacent districts or use Plan Your Event.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {districtBusinesses.map((biz) => {
                const primaryPkg = biz.packages[0];
                return (
                  <article
                    key={biz.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-slate-100 relative">
                        <ImageWithFallback
                          src={biz.coverImage}
                          alt={biz.businessName}
                          className="w-full h-full object-cover"
                        />
                        {biz.verified && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0A1628]/85 text-blue-300 text-xs font-semibold">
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
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {biz.district}, UP
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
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

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                          <div>
                            <span className="text-xs text-slate-500">{t.startingFrom}</span>
                            <div className="font-mono text-base font-bold text-[#0A1628] tabular-nums">
                              {formatInr(biz.startingPriceInr)}
                            </div>
                          </div>
                          <span className="text-xs text-slate-500">
                            {biz.eventsCompleted} events
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectBusiness(biz)}
                        className="py-2.5 px-3 border border-slate-300 hover:border-[#0A1628] text-[#0A1628] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        {t.viewProfile}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          primaryPkg ? onBookPackage(biz, primaryPkg) : onSelectBusiness(biz)
                        }
                        className="py-2.5 px-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        {t.bookNow}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Workers Section */}
        <div className="space-y-6 pt-4">
          <h2 className="font-display text-2xl font-bold text-[#0A1628]">
            Available Event Workers in {districtName} ({districtWorkers.length})
          </h2>

          {districtWorkers.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
              No event workers currently registered for {districtName}.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {districtWorkers.map((w) => (
                <div key={w.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <ImageWithFallback src={w.avatarImage} alt={w.fullName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2563EB] font-semibold">{w.workCategoryLabel}</div>
                      <h3 className="font-display font-bold text-base text-[#0A1628]">{w.fullName}</h3>
                      <div className="text-xs text-slate-500">{w.district}, UP · {w.experienceYears} yrs exp</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{w.bio}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-mono font-bold text-[#0A1628] tabular-nums">
                      {formatInr(w.dailyWageInr)} / day
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('worker')}
                      className="px-3 py-1.5 bg-[#0A1628] text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Hire Worker
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
