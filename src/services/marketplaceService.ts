import {
  SAMPLE_ACCOUNTS,
  SAMPLE_BOOKINGS,
  SAMPLE_BUSINESSES,
  SAMPLE_COMPLAINTS,
  SAMPLE_MULTI_EVENTS,
  SAMPLE_REVIEWS,
  SAMPLE_WORKERS,
  SAMPLE_WORK_REQUESTS,
} from '../data/sampleData';
import {
  AdminComplaint,
  AppSettings,
  Booking,
  BookingStatus,
  CustomerReview,
  DjBusiness,
  MediaItem,
  MultiServiceEventPlan,
  ServicePackage,
  UserAccount,
  VerificationStatus,
  WorkerProfile,
  WorkRequest,
  WorkRequestStatus,
} from '../types/marketplace';

const STORAGE_KEY = 'eventsaathi_all_in_one_state_v2';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  apkUrl: 'https://github.com/aryanmaurya/eventsaathi/releases/download/v1.3.0/eventsaathi-v1.3.0.apk',
  apkVersion: 'v1.3.0',
  apkReleaseDate: '2026-12-18',
  apkFileSize: '19.4 MB',
  updateAvailable: true,
};

export interface MarketplaceState {
  businesses: DjBusiness[];
  bookings: Booking[];
  multiEvents: MultiServiceEventPlan[];
  workers: Record<string, WorkerProfile>;
  workRequests: WorkRequest[];
  accounts: UserAccount[];
  reviews: CustomerReview[];
  complaints: AdminComplaint[];
  currentUser: UserAccount | null;
  settings: AppSettings;
}

export function loadInitialMarketplaceState(): MarketplaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MarketplaceState;
      if (parsed && Array.isArray(parsed.businesses) && Array.isArray(parsed.bookings)) {
        return {
          ...parsed,
          settings: parsed.settings ?? DEFAULT_APP_SETTINGS,
        };
      }
    }
  } catch {
    // Fallback cleanly
  }

  return {
    businesses: SAMPLE_BUSINESSES,
    bookings: SAMPLE_BOOKINGS,
    multiEvents: SAMPLE_MULTI_EVENTS,
    workers: SAMPLE_WORKERS,
    workRequests: SAMPLE_WORK_REQUESTS,
    accounts: SAMPLE_ACCOUNTS,
    reviews: SAMPLE_REVIEWS,
    complaints: SAMPLE_COMPLAINTS,
    currentUser: null,
    settings: DEFAULT_APP_SETTINGS,
  };
}

export function persistMarketplaceState(state: MarketplaceState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetPrototypeState(): MarketplaceState {
  const fresh: MarketplaceState = {
    businesses: SAMPLE_BUSINESSES,
    bookings: SAMPLE_BOOKINGS,
    multiEvents: SAMPLE_MULTI_EVENTS,
    workers: SAMPLE_WORKERS,
    workRequests: SAMPLE_WORK_REQUESTS,
    accounts: SAMPLE_ACCOUNTS,
    reviews: SAMPLE_REVIEWS,
    complaints: SAMPLE_COMPLAINTS,
    currentUser: null,
    settings: DEFAULT_APP_SETTINGS,
  };
  persistMarketplaceState(fresh);
  return fresh;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateBookingCode(): string {
  const num = Math.floor(100 + Math.random() * 899);
  return `ES-2026-${num}`;
}

export const MarketplaceHelpers = {
  createBookingRecord(
    input: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'>
  ): Booking {
    return {
      ...input,
      id: `bkg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      bookingCode: generateBookingCode(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
  },
  createPackageRecord(
    businessId: string,
    pkg: Omit<ServicePackage, 'id' | 'businessId'>
  ): ServicePackage {
    return {
      ...pkg,
      id: `pkg_${Date.now()}`,
      businessId,
    };
  },
  createMediaRecord(
    businessId: string,
    media: Omit<MediaItem, 'id' | 'businessId'>
  ): MediaItem {
    return {
      ...media,
      id: `med_${Date.now()}`,
      businessId,
    };
  },
  createMultiEventRecord(
    input: Omit<MultiServiceEventPlan, 'id' | 'createdAt'>
  ): MultiServiceEventPlan {
    return {
      ...input,
      id: `evp_${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
  },
};
