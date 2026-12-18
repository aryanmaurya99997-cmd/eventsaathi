import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Pause,
  Phone,
  Play,
  Star,
  Video,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, TRANSLATIONS } from '../i18n/translations';
import { formatInr } from '../services/marketplaceService';
import { DjBusiness, Language, MediaItem, ServicePackage } from '../types/marketplace';
import { ImageWithFallback } from './ImageWithFallback';

interface DjProfileModalProps {
  business: DjBusiness | null;
  language: Language;
  onClose: () => void;
  onBookPackage: (business: DjBusiness, pkg: ServicePackage) => void;
}

export function DjProfileModal({
  business,
  language,
  onClose,
  onBookPackage,
}: DjProfileModalProps) {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'packages' | 'media'>('packages');
  const [activeVideo, setActiveVideo] = useState<MediaItem | null>(null);
  const [isPlayingReel, setIsPlayingReel] = useState(true);

  if (!business) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dj-profile-title"
    >
      <div className="bg-white w-full max-w-4xl max-h-[92vh] rounded-t-3xl md:rounded-2xl overflow-hidden flex flex-col border border-slate-200 shadow-2xl">
        {/* Header visual */}
        <div className="relative h-52 md:h-64 shrink-0 bg-[#0A1628]">
          <ImageWithFallback
            src={business.coverImage}
            alt={business.businessName}
            fallbackTitle={business.businessName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/45 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/85 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200 mb-1.5">
              <span>{CATEGORY_LABELS[business.primaryCategory][language]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {business.city}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300 font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-300" />
                {business.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {business.eventsCompleted} {t.eventsLabel}
              </span>
            </div>
            <h2 id="dj-profile-title" className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {business.businessName}
            </h2>
            <p className="text-sm text-slate-200 mt-1 line-clamp-1">{business.tagline}</p>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Contact & description */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-5 border-b border-slate-200">
            <div className="md:col-span-2">
              <p className="text-sm leading-relaxed text-slate-600">{business.description}</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-800 font-medium">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span className="tabular-nums">{business.contactPhone}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-600 text-xs">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{business.areaAddress}</span>
              </div>
            </div>
          </div>

          {/* Segmented switch: Packages vs Photos & Videos */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab('packages')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'packages'
                    ? 'bg-white text-[#0A1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {t.packagesLabel} ({business.packages.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('media')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'media'
                    ? 'bg-white text-[#0A1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1628]'
                }`}
              >
                {t.photosVideosLabel} ({business.media.length})
              </button>
            </div>
          </div>

          {activeTab === 'packages' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {business.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between bg-white hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-xs font-medium text-[#2563EB]">
                          {CATEGORY_LABELS[pkg.category][language]}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#0A1628] mt-0.5">
                          {pkg.title}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-lg font-bold text-[#0A1628] tabular-nums">
                          {formatInr(pkg.priceInr)}
                        </div>
                        <div className="text-xs text-slate-500 tabular-nums">
                          Advance {formatInr(pkg.advanceInr)}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mb-3">{pkg.description}</p>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="tabular-nums">{pkg.durationHours} hrs setup & performance</span>
                    </div>

                    <ul className="space-y-1.5 mb-5">
                      {pkg.equipmentIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookPackage(business, pkg)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    {t.requestBooking}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {activeVideo && (
                <div className="rounded-xl overflow-hidden bg-[#0A1628] border border-slate-800 text-white">
                  <div className="relative h-56 md:h-72 overflow-hidden">
                    <ImageWithFallback
                      src={activeVideo.thumbnailUrl || activeVideo.url}
                      alt={activeVideo.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isPlayingReel ? 'scale-105' : 'scale-100'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-blue-300">{activeVideo.eventTag}</span>
                        <h4 className="font-semibold text-base">{activeVideo.title}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsPlayingReel((prev) => !prev)}
                          className="px-3 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {isPlayingReel ? (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Pause Preview
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" /> Play Preview
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveVideo(null)}
                          className="px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium cursor-pointer"
                        >
                          {t.close}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {business.media.map((item) => (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                  >
                    <div className="relative aspect-[4/3] bg-slate-900">
                      {item.type === 'video' && item.url.startsWith('blob:') ? (
                        <video
                          src={item.url}
                          controls
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageWithFallback
                          src={item.thumbnailUrl || item.url}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {item.type === 'video' && !item.url.startsWith('blob:') && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideo(item);
                            setIsPlayingReel(true);
                          }}
                          className="absolute inset-0 bg-slate-950/35 hover:bg-slate-950/50 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <span className="w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 ml-0.5" />
                          </span>
                        </button>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          {item.type === 'video' && <Video className="w-3.5 h-3.5 text-[#2563EB]" />}
                          {item.eventTag}
                        </span>
                        {item.durationLabel && (
                          <span className="font-mono tabular-nums">{item.durationLabel}</span>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-[#0A1628] mt-1 line-clamp-1">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
