export type Language = 'en' | 'hi';

export type ScreenId =
  | 'home'
  | 'auth'
  | 'customer'
  | 'owner'
  | 'worker'
  | 'booking'
  | 'plan_event'
  | 'admin'
  | 'district_page';

export type UserRole =
  | 'customer'
  | 'dj_owner'
  | 'dj_operator'
  | 'light_operator'
  | 'cook'
  | 'halwai'
  | 'waiter'
  | 'tent_worker'
  | 'decoration_worker'
  | 'photographer'
  | 'helper'
  | 'cleaning_staff'
  | 'event_manager'
  | 'admin';

export type ServiceCategory =
  | 'dj_and_sound'
  | 'tent_and_pandal'
  | 'catering'
  | 'cook_and_halwai'
  | 'wedding_decoration'
  | 'flower_decoration'
  | 'stage_decoration'
  | 'lighting_services'
  | 'waiter_staff'
  | 'event_labour'
  | 'photography'
  | 'makeup_artist'
  | 'mehndi_artist'
  | 'event_planner'
  | 'generator_electricity'
  | 'ac_cooler_rental'
  | 'chairs_tables'
  | 'wedding_vehicles'
  | 'security_guards'
  | 'cleaning_services'
  | 'water_supply'
  | 'other_services';

export type BookingStatus =
  | 'draft'
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'completed';

export type WorkRequestStatus = 'pending' | 'accepted' | 'declined';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type EventType =
  | 'Wedding / Baraat'
  | 'Sangeet / Mehndi'
  | 'Reception'
  | 'Corporate Event'
  | 'Birthday / Private Party'
  | 'Anniversary / Shagun'
  | 'College Fest / Garba';

/**
 * Supabase-ready table mapping: `profiles`
 */
export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  state: string; // "Uttar Pradesh"
  district: string; // One of 75 UP districts
  city: string;
  pincode: string;
  role: UserRole;
  createdAt: string;
  isSample?: boolean;
}

/**
 * Supabase-ready table mapping: `service_packages`
 */
export interface ServicePackage {
  id: string;
  businessId: string;
  title: string;
  category: ServiceCategory;
  priceInr: number;
  advanceInr: number;
  durationHours: number;
  equipmentIncluded: string[];
  description: string;
}

/**
 * Supabase-ready table mapping: `media_items`
 */
export interface MediaItem {
  id: string;
  businessId: string;
  type: 'photo' | 'video';
  url: string;
  thumbnailUrl?: string;
  title: string;
  durationLabel?: string;
  eventTag: string;
}

/**
 * Supabase-ready table mapping: `dj_businesses` (All-in-One Uttar Pradesh Wedding Businesses)
 */
export interface DjBusiness {
  id: string;
  ownerId: string;
  businessName: string;
  tagline: string;
  state: string; // "Uttar Pradesh"
  district: string; // One of 75 UP districts
  city: string;
  areaAddress: string;
  pincode: string;
  serviceCoverageDistricts: string[]; // Multi-district service coverage
  contactPhone: string;
  primaryCategory: ServiceCategory;
  categories: ServiceCategory[];
  rating: number;
  eventsCompleted: number;
  startingPriceInr: number;
  coverImage: string;
  description: string;
  verified: boolean;
  verificationStatus: VerificationStatus;
  documentsSubmitted: string[];
  referralCode: string;
  earningsTotal: number;
  packages: ServicePackage[];
  media: MediaItem[];
}

/**
 * Supabase-ready table mapping: `bookings`
 */
export interface Booking {
  id: string;
  bookingCode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  businessId: string;
  businessName: string;
  packageId: string;
  packageTitle: string;
  eventDate: string;
  eventLocation: string;
  district: string;
  city: string;
  eventType: EventType;
  totalPriceInr: number;
  advanceInr: number;
  status: BookingStatus;
  source: 'online_request' | 'offline_manual' | 'plan_your_event';
  multiEventId?: string;
  notes?: string;
  cancellationReason?: string;
  refundRequested?: boolean;
  refundStatus?: 'none' | 'requested' | 'approved' | 'processed';
  createdAt: string;
  isSample?: boolean;
}

export interface MultiServiceEventPlan {
  id: string;
  customerId: string;
  eventTitle: string;
  eventDate: string;
  district: string;
  city: string;
  eventLocation: string;
  eventType: EventType;
  selectedVendorIds: string[];
  bookingIds: string[];
  totalEstimatedBudget: number;
  createdAt: string;
}

/**
 * Supabase-ready table mapping: `worker_profiles`
 */
export interface WorkerProfile {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  role: UserRole;
  workCategoryLabel: string;
  experienceYears: number;
  state: string;
  district: string; // Primary district
  serviceDistricts: string[]; // Multi-district availability
  city: string;
  dailyWageInr: number;
  bio: string;
  skills: string[];
  availableDates: string[]; // ISO YYYY-MM-DD strings
  avatarImage: string;
  verified: boolean;
  verificationStatus: VerificationStatus;
}

/**
 * Supabase-ready table mapping: `work_requests`
 */
export interface WorkRequest {
  id: string;
  workerId: string;
  businessId: string;
  businessName: string;
  eventTitle: string;
  eventDate: string;
  district: string;
  venueArea: string;
  shiftHours: string;
  offeredWageInr: number;
  roleNeeded: UserRole;
  status: WorkRequestStatus;
  isSample?: boolean;
}

export interface CustomerReview {
  id: string;
  businessId: string;
  businessName: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AdminComplaint {
  id: string;
  reporterId: string;
  reporterName: string;
  subject: string;
  details: string;
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
}

export interface PopularServiceItem {
  id: string;
  titleEn: string;
  titleHi: string;
  category: ServiceCategory;
  startingPriceInr: number;
  unitEn: string;
  unitHi: string;
  image: string;
  highlightEn: string;
  highlightHi: string;
  defaultBusinessId: string;
  defaultPackageId: string;
}

export interface AppSettings {
  apkUrl: string;
  apkVersion: string;
  apkReleaseDate: string;
  apkFileSize: string;
  updateAvailable: boolean;
}

