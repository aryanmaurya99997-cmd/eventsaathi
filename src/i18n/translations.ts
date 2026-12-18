import { Language, ServiceCategory, UserRole } from '../types/marketplace';
import { UP_DISTRICTS } from '../data/upDistricts';

export { UP_DISTRICTS };
export const CITIES = UP_DISTRICTS;

export const ROLE_LABELS: Record<UserRole, { en: string; hi: string }> = {
  customer: { en: 'Customer', hi: 'ग्राहक (Customer)' },
  dj_owner: { en: 'UP Business Owner', hi: 'यूपी व्यवसाय मालिक (Vendor)' },
  dj_operator: { en: 'DJ Operator', hi: 'DJ ऑपरेटर' },
  light_operator: { en: 'Light Operator', hi: 'लाइट ऑपरेटर' },
  cook: { en: 'Cook / Maharaj', hi: 'रसोइया / महाराज' },
  halwai: { en: 'Halwai Specialist', hi: 'हलवाई' },
  waiter: { en: 'Waiter & Serving Staff', hi: 'वेटर और सर्विंग स्टाफ' },
  tent_worker: { en: 'Tent & Pandal Erector', hi: 'टेंट और पंडाल कारीगर' },
  decoration_worker: { en: 'Decoration Worker', hi: 'सजावट कारीगर' },
  photographer: { en: 'Photographer / Videographer', hi: 'फोटोग्राफर / वीडियोग्राफर' },
  helper: { en: 'Event Helper / Loader', hi: 'इवेंट हेल्पर / लोडर' },
  cleaning_staff: { en: 'Cleaning Staff', hi: 'सफाई कर्मचारी' },
  event_manager: { en: 'Event Manager', hi: 'इवेंट मैनेजर' },
  admin: { en: 'UP Platform Admin', hi: 'यूपी एडमिनिस्ट्रेटर' },
};

export const CATEGORY_LABELS: Record<ServiceCategory, { en: string; hi: string; shortEn: string; shortHi: string }> = {
  dj_and_sound: {
    en: 'DJ & Sound System',
    hi: 'DJ और साउंड सिस्टम',
    shortEn: 'Line-Array, Consoles & Trusses',
    shortHi: 'लाइन-एरे, मिक्सर और कंसोल',
  },
  tent_and_pandal: {
    en: 'Tent & Pandal',
    hi: 'टेंट और पंडाल',
    shortEn: 'Waterproof Domes & Mandaps',
    shortHi: 'वाटरप्रूफ टेंट और मंडप',
  },
  catering: {
    en: 'Catering Services',
    hi: 'कैटरिंग सर्विसेज',
    shortEn: 'Buffet, Live Counters & Banquets',
    shortHi: 'बुफेट, लाइव काउंटर और दावत',
  },
  cook_and_halwai: {
    en: 'Cook & Halwai',
    hi: 'रसोइया और हलवाई',
    shortEn: 'Traditional Chefs & Sweet Masters',
    shortHi: 'पारंपरिक बावर्ची और हलवाई',
  },
  wedding_decoration: {
    en: 'Wedding Decoration',
    hi: 'शादी की सजावट',
    shortEn: 'Theme Decor & Gate Styling',
    shortHi: 'थीम डेकोर और एंट्रेंस गेट',
  },
  flower_decoration: {
    en: 'Flower Decoration',
    hi: 'फूलों की सजावट',
    shortEn: 'Fresh Marigold, Orchids & Roses',
    shortHi: 'ताजे गेंदा, गुलाब और ऑर्किड',
  },
  stage_decoration: {
    en: 'Stage Decoration',
    hi: 'स्टेज सजावट',
    shortEn: 'Bridal Sangeet & Reception Stages',
    shortHi: 'दूल्हा-दुल्हन स्टेज और जयमाला',
  },
  lighting_services: {
    en: 'Lighting Services',
    hi: 'लाइटिंग सर्विसेज',
    shortEn: 'Sharpy Beams, Fairy & LED Wash',
    shortHi: 'शार्पी बीम, फेयरी और LED लाइट्स',
  },
  waiter_staff: {
    en: 'Waiter & Serving Staff',
    hi: 'वेटर और सर्विंग स्टाफ',
    shortEn: 'Uniformed Banquet Servers',
    shortHi: 'वर्दीधारी सर्विंग स्टाफ',
  },
  event_labour: {
    en: 'Event Labour & Helpers',
    hi: 'इवेंट लेबर और हेल्पर्स',
    shortEn: 'Loading, Rigging & Packers',
    shortHi: 'लोडिंग, रिगिंग और शिफ्टिंग',
  },
  photography: {
    en: 'Photography & Videography',
    hi: 'फोटोग्राफी और वीडियोग्राफी',
    shortEn: 'Candid, Drone & Cinematic Films',
    shortHi: 'कैंडिड, ड्रोन और सिनेमैटिक फिल्म',
  },
  makeup_artist: {
    en: 'Wedding Makeup Artist',
    hi: 'ब्राइडल मेकअप आर्टिस्ट',
    shortEn: 'Bridal HD Makeup & Hairstyles',
    shortHi: 'ब्राइडल एचडी मेकअप और हेयरस्टाइल',
  },
  mehndi_artist: {
    en: 'Mehndi Artist',
    hi: 'मेहंदी आर्टिस्ट',
    shortEn: 'Bridal Arabic & Rajasthani Mehndi',
    shortHi: 'ब्राइडल अरेबिक और राजस्थानी मेहंदी',
  },
  event_planner: {
    en: 'Event Planner',
    hi: 'इवेंट प्लानर',
    shortEn: 'Complete Wedding Coordination',
    shortHi: 'संपूर्ण शादी प्रबंधन',
  },
  generator_electricity: {
    en: 'Generator & Electricity',
    hi: 'जनरेटर और बिजली सेवाएं',
    shortEn: 'Silent DG Sets & Power Distribution',
    shortHi: 'साइलेंट जनरेटर और पावर केबल',
  },
  ac_cooler_rental: {
    en: 'AC & Cooler Rental',
    hi: 'AC और कूलर रेंटल',
    shortEn: 'Tent ACs & Desert Coolers',
    shortHi: 'पोर्टेबल AC और डेजर्ट कूलर',
  },
  chairs_tables: {
    en: 'Chairs & Table Rental',
    hi: 'कुर्सी और टेबल रेंटल',
    shortEn: 'Banquet Chairs & Sofa Sets',
    shortHi: 'कुर्सियां, डाइनिंग टेबल और सोफा',
  },
  wedding_vehicles: {
    en: 'Wedding Vehicles & Baraat',
    hi: 'शादी की गाड़ियां और बारात',
    shortEn: 'Vintage Cars, Ghodi & Rath',
    shortHi: 'विंटेज कार, घोड़ी और बग्गी',
  },
  security_guards: {
    en: 'Security Guards',
    hi: 'सिक्योरिटी गार्ड्स',
    shortEn: 'Bouncers & Event Security',
    shortHi: 'बाउंसर और सुरक्षा गार्ड',
  },
  cleaning_services: {
    en: 'Cleaning Services',
    hi: 'सफाई सेवाएं',
    shortEn: 'Pre & Post Event Deep Cleaning',
    shortHi: 'इवेंट से पहले और बाद की सफाई',
  },
  water_supply: {
    en: 'Water Supply',
    hi: 'वाटर सप्लाई टैंकर',
    shortEn: 'Tanker & Mineral Water Supply',
    shortHi: 'पानी के टैंकर और डिस्पेंसर',
  },
  other_services: {
    en: 'Other Event Services',
    hi: 'अन्य इवेंट सेवाएं',
    shortEn: 'Fireworks, Dhol & Special Effects',
    shortHi: 'आतिशबाजी, ढोल और स्पेशल इफेक्ट्स',
  },
};

interface Dictionary {
  brandTagline: string;
  navHome: string;
  navExplore: string;
  navDashboards: string;
  navBook: string;
  navPlanEvent: string;
  navAdmin: string;
  signIn: string;
  account: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  selectDistrict: string;
  selectCity: string;
  searchBtn: string;
  browseCategories: string;
  allCategories: string;
  featuredBusinesses: string;
  featuredSubtitle: string;
  popularServices: string;
  popularSubtitle: string;
  startingFrom: string;
  viewProfile: string;
  bookNow: string;
  planYourEventBtn: string;
  shareAppBtn: string;
  installAppBtn: string;
  prototypeNotice: string;
  supabaseReadyNote: string;
  // Auth
  authTitleLogin: string;
  authTitleRegister: string;
  authSubtitle: string;
  tabSignIn: string;
  tabRegister: string;
  selectAccountType: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  districtLabel: string;
  cityLabel: string;
  pincodeLabel: string;
  passwordLabel: string;
  createAccountBtn: string;
  signInBtn: string;
  quickDemoAccess: string;
  quickDemoHint: string;
  noOtpNotice: string;
  // Plan Your Event
  planEventTitle: string;
  planEventSubtitle: string;
  eventTitleLabel: string;
  eventDateLabel: string;
  eventVenueLabel: string;
  eventTypeLabel: string;
  selectVendorsPrompt: string;
  estimatedBudget: string;
  bookAllSelectedVendors: string;
  eventDashboardTitle: string;
  // Customer Dashboard
  customerDashTitle: string;
  customerDashSubtitle: string;
  searchBusinessesPlaceholder: string;
  bookingHistoryTitle: string;
  sampleDataTag: string;
  noBookingsFound: string;
  requestBooking: string;
  cancelBooking: string;
  requestRefund: string;
  // Owner Dashboard
  ownerDashTitle: string;
  ownerDashSubtitle: string;
  tabOverviewBookings: string;
  tabPackagesPricing: string;
  tabPhotosVideos: string;
  tabBusinessProfile: string;
  tabVerification: string;
  addOfflineBooking: string;
  acceptOrder: string;
  rejectOrder: string;
  addNewPackage: string;
  uploadMediaTitle: string;
  saveProfile: string;
  submitVerification: string;
  verificationPending: string;
  verificationApproved: string;
  referralCodeLabel: string;
  serviceCoverageLabel: string;
  // Worker Dashboard
  workerDashTitle: string;
  workerDashSubtitle: string;
  workCategoryLabel: string;
  experienceYearsLabel: string;
  dailyWageLabel: string;
  availableDatesTitle: string;
  availableDatesHint: string;
  workRequestsTitle: string;
  acceptShift: string;
  declineShift: string;
  // Admin Panel
  adminTitle: string;
  adminSubtitle: string;
  adminTabVerifications: string;
  adminTabDistricts: string;
  adminTabComplaints: string;
  approveVendor: string;
  rejectVendor: string;
  resolveComplaint: string;
  // Booking Page
  bookingPageTitle: string;
  bookingPageSubtitle: string;
  customerDetails: string;
  eventDetails: string;
  eventDate: string;
  eventLocation: string;
  eventType: string;
  selectedBusiness: string;
  selectedPackage: string;
  priceBreakdown: string;
  packagePrice: string;
  bookingAdvance: string;
  balanceAtEvent: string;
  bookingStatusLabel: string;
  submitBookingRequest: string;
  noOnlinePaymentNote: string;
  bookingConfirmedBanner: string;
  // Common
  available: string;
  busy: string;
  pending: string;
  confirmed: string;
  rejected: string;
  cancelled: string;
  completed: string;
  draft: string;
  accepted: string;
  declined: string;
  eventsLabel: string;
  packagesLabel: string;
  photosVideosLabel: string;
  contactLabel: string;
  close: string;
  signOut: string;
  settingsTitle: string;
  downloadAndroidApk: string;
  apkVersionLabel: string;
  apkReleaseDateLabel: string;
  apkFileSizeLabel: string;
  updateAvailableBadge: string;
  apkComingSoon: string;
  apkComingSoonDesc: string;
  downloadNow: string;
  referralStatsTitle: string;
  totalReferrals: string;
  inviteClicks: string;
  referralEarnings: string;
  copyReferralLink: string;
  shareAppModalTitle: string;
  shareAppSubtitle: string;
  adminApkTab: string;
  apkUrlLabel: string;
  saveChanges: string;
  googleDriveSync: string;
  connectDrive: string;
  backupToDrive: string;
  viewDriveBackups: string;
}

export const TRANSLATIONS: Record<Language, Dictionary> = {
  en: {
    brandTagline: 'Har Event Ka Apna Saathi — Uttar Pradesh’s Premier Event Marketplace.',
    navHome: 'Home',
    navExplore: 'Explore UP',
    navDashboards: 'Dashboards',
    navBook: 'Book Service',
    navPlanEvent: 'Plan Event',
    navAdmin: 'UP Admin',
    signIn: 'Sign In',
    account: 'Account',
    heroTitle: 'Uttar Pradesh’s #1 Wedding, DJ & Event Services Marketplace',
    heroSubtitle:
      'Serving all 75 districts of Uttar Pradesh. Book verified caterers, tents, decorators, DJs, makeup artists, photographers, and event crew across Lucknow, Varanasi, Prayagraj, Agra, Kanpur, and beyond.',
    searchPlaceholder: 'Search by district (e.g. Lucknow, Varanasi, Pratapgarh)...',
    selectDistrict: 'Select UP District',
    selectCity: 'Select District',
    searchBtn: 'Find Vendors in UP',
    browseCategories: 'All 22 Event Service Categories',
    allCategories: 'All Services',
    featuredBusinesses: 'Featured Wedding & Event Providers in UP',
    featuredSubtitle: 'Verified businesses with multi-district service coverage across Uttar Pradesh.',
    popularServices: 'Popular Wedding Services in UP',
    popularSubtitle: 'Ready-to-book multi-service wedding configurations.',
    startingFrom: 'Starting from',
    viewProfile: 'View Profile',
    bookNow: 'Book Now',
    planYourEventBtn: 'Plan Your Event (Multi-Vendor)',
    shareAppBtn: 'Share EventSaathi',
    installAppBtn: 'Install App (PWA)',
    prototypeNotice:
      'Uttar Pradesh Expansion Mode: Fully configured for all 75 UP districts with multi-district service coverage and Supabase RLS readiness.',
    supabaseReadyNote: 'Supabase Auth & PostgreSQL Schema Ready',
    authTitleLogin: 'Sign in to EventSaathi UP',
    authTitleRegister: 'Create your EventSaathi UP account',
    authSubtitle: 'Select your district across Uttar Pradesh and your role to access dashboards.',
    tabSignIn: 'Sign In',
    tabRegister: 'Register',
    selectAccountType: 'Account Type',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Mobile Number',
    districtLabel: 'UP District',
    cityLabel: 'City / Town',
    pincodeLabel: 'PIN Code',
    passwordLabel: 'Password',
    createAccountBtn: 'Create Account',
    signInBtn: 'Sign In to Dashboard',
    quickDemoAccess: 'Quick Role Preview (Sample Accounts)',
    quickDemoHint: 'Switch instantly into Customer, Vendor, Worker, or Admin roles.',
    noOtpNotice: 'Prototype authentication: Exclusive to Uttar Pradesh with no OTP required.',
    planEventTitle: 'Plan Your Complete Event in Uttar Pradesh',
    planEventSubtitle: 'Select multiple services across UP districts, estimate combined budget, and dispatch individual requests to every vendor.',
    eventTitleLabel: 'Event Title (e.g. Lucknow Royal Wedding)',
    eventDateLabel: 'Event Date',
    eventVenueLabel: 'Venue Name & District',
    eventTypeLabel: 'Event Type',
    selectVendorsPrompt: 'Select Event Vendors across UP Districts:',
    estimatedBudget: 'Estimated Combined Budget',
    bookAllSelectedVendors: 'Book All Selected Vendors Now',
    eventDashboardTitle: 'My UP Event Dashboard',
    customerDashTitle: 'Customer & Event Dashboard',
    customerDashSubtitle: 'Explore UP wedding vendors, inspect portfolios, and track your bookings across districts.',
    searchBusinessesPlaceholder: 'Filter by vendor name, category, or district...',
    bookingHistoryTitle: 'My Bookings & Event Requests',
    sampleDataTag: 'Sample Prototype Entry',
    noBookingsFound: 'No bookings match your current filter.',
    requestBooking: 'Request Booking',
    cancelBooking: 'Cancel Booking',
    requestRefund: 'Request Refund',
    ownerDashTitle: 'UP Business Owner / Vendor Dashboard',
    ownerDashSubtitle: 'Manage your business profile, service packages, photo gallery, verification documents, and multi-district coverage.',
    tabOverviewBookings: 'Bookings & Orders',
    tabPackagesPricing: 'Packages & Pricing',
    tabPhotosVideos: 'Photos & Videos',
    tabBusinessProfile: 'Business Profile',
    tabVerification: 'Verification & KYC',
    addOfflineBooking: 'Add Offline Booking',
    acceptOrder: 'Accept Order',
    rejectOrder: 'Reject',
    addNewPackage: 'Add Service Package',
    uploadMediaTitle: 'Upload Photo or Video',
    saveProfile: 'Save Business Profile',
    submitVerification: 'Submit Documents for Verification',
    verificationPending: 'Verification Pending Admin Review',
    verificationApproved: 'Verified UP Business Provider',
    referralCodeLabel: 'Your Unique Business Referral Code',
    serviceCoverageLabel: 'Service Coverage Districts (Multi-District)',
    workerDashTitle: 'UP Worker Job Marketplace Dashboard',
    workerDashSubtitle: 'Manage your wage expectations, shift availability calendar, and multi-district work invitations.',
    workCategoryLabel: 'Job Role',
    experienceYearsLabel: 'Experience (Years)',
    dailyWageLabel: 'Expected Daily Wage (₹)',
    availableDatesTitle: 'Upcoming Date Availability',
    availableDatesHint: 'Tap dates to toggle between Available and Busy.',
    workRequestsTitle: 'Incoming Shift Requests',
    acceptShift: 'Accept Shift',
    declineShift: 'Decline',
    adminTitle: 'Uttar Pradesh Administration Panel',
    adminSubtitle: 'Manage all 75 UP districts, service categories, vendor verifications, reviews, and complaints.',
    adminTabVerifications: 'Vendor Verifications',
    adminTabDistricts: '75 UP Districts Directory',
    adminTabComplaints: 'Complaints & Reports',
    approveVendor: 'Approve & Verify',
    rejectVendor: 'Reject Verification',
    resolveComplaint: 'Mark Resolved',
    bookingPageTitle: 'Service Booking Request',
    bookingPageSubtitle: 'Lock in your event date, venue, and selected package with transparent pricing.',
    customerDetails: 'Customer Details',
    eventDetails: 'Event Details',
    eventDate: 'Event Date',
    eventLocation: 'Venue & District',
    eventType: 'Event Type',
    selectedBusiness: 'Event Business / Vendor',
    selectedPackage: 'Selected Package',
    priceBreakdown: 'Price & Advance Breakdown',
    packagePrice: 'Package Price',
    bookingAdvance: 'Suggested Advance',
    balanceAtEvent: 'Balance at Event',
    bookingStatusLabel: 'Booking Status',
    submitBookingRequest: 'Submit Booking Request',
    noOnlinePaymentNote: 'Demo mode: Online payment integration is disabled until verified payment gateway is connected.',
    bookingConfirmedBanner: 'Booking request submitted successfully! Each vendor will independently confirm your request.',
    available: 'Available',
    busy: 'Busy',
    pending: 'Pending',
    confirmed: 'Confirmed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
    completed: 'Completed',
    draft: 'Draft',
    accepted: 'Accepted',
    declined: 'Declined',
    eventsLabel: 'events',
    packagesLabel: 'packages',
    photosVideosLabel: 'Photos & Videos',
    contactLabel: 'Contact',
    close: 'Close',
    signOut: 'Sign Out',
    settingsTitle: 'App Settings & Android APK',
    downloadAndroidApk: 'Download Android App (APK)',
    apkVersionLabel: 'Version',
    apkReleaseDateLabel: 'Release Date',
    apkFileSizeLabel: 'File Size',
    updateAvailableBadge: 'Update Available!',
    apkComingSoon: 'Android APK Coming Soon',
    apkComingSoonDesc: 'Official verified EventSaathi APK is currently in final testing.',
    downloadNow: 'Download APK Now',
    referralStatsTitle: 'Your Referral & Invite Stats',
    totalReferrals: 'Total Referrals',
    inviteClicks: 'Invite Link Clicks',
    referralEarnings: 'Referral Credits / Bonus',
    copyReferralLink: 'Copy Referral Link',
    shareAppModalTitle: 'Share EventSaathi',
    shareAppSubtitle: 'Help friends, vendors and event workers join Uttar Pradesh’s top event marketplace.',
    adminApkTab: 'APK & App Settings',
    apkUrlLabel: 'APK Download URL (Secure HTTPS)',
    saveChanges: 'Save Changes',
    googleDriveSync: 'Google Drive Cloud Backup',
    connectDrive: 'Connect Google Drive',
    backupToDrive: 'Backup Bookings & Data to Drive',
    viewDriveBackups: 'View Google Drive Backups',
  },
  hi: {
    brandTagline: 'हर इवेंट का अपना साथी — उत्तर प्रदेश का प्रमुख इवेंट मार्केटप्लेस।',
    navHome: 'होम',
    navExplore: 'यूपी वेंडर',
    navDashboards: 'डैशबोर्ड',
    navBook: 'बुक करें',
    navPlanEvent: 'इवेंट प्लान',
    navAdmin: 'यूपी एडमिन',
    signIn: 'साइन इन',
    account: 'अकाउंट',
    heroTitle: 'उत्तर प्रदेश का नंबर 1 वेडिंग, DJ और इवेंट सर्विसेज मार्केटप्लेस',
    heroSubtitle:
      'उत्तर प्रदेश के सभी 75 जिलों में उपलब्ध। लखनऊ, वाराणसी, प्रयागराज, आगरा, कानपुर और अन्य सभी जिलों में सत्यापित कैटरर्स, टेंट, डेकोरेटर, DJ और फोटोग्राफर बुक करें।',
    searchPlaceholder: 'जिला खोजें (जैसे: लखनऊ, वाराणसी, प्रतापगढ़)...',
    selectDistrict: 'यूपी जिला चुनें',
    selectCity: 'जिला चुनें',
    searchBtn: 'यूपी वेंडर खोजें',
    browseCategories: 'सभी 22 इवेंट सर्विस श्रेणियां',
    allCategories: 'सभी सेवाएं',
    featuredBusinesses: 'उत्तर प्रदेश के प्रमुख वेडिंग और इवेंट वेंडर',
    featuredSubtitle: 'पूरे यूपी में मल्टी-डिस्ट्रिक सर्विस कवरेज के साथ सत्यापित व्यवसाय।',
    popularServices: 'यूपी में लोकप्रिय वेडिंग सेवाएं',
    popularSubtitle: 'शादियों के लिए तैयार मल्टी-सर्विस पैकेज।',
    startingFrom: 'शुरुआती कीमत',
    viewProfile: 'प्रोफाइल देखें',
    bookNow: 'अभी बुक करें',
    planYourEventBtn: 'इवेंट प्लान करें (मल्टी-वेंडर)',
    shareAppBtn: 'EventSaathi शेयर करें',
    installAppBtn: 'ऐप इंस्टॉल करें (PWA)',
    prototypeNotice:
      'उत्तर प्रदेश विस्तार मोड: सभी 75 जिलों और मल्टी-डिस्ट्रिक सर्विस कवरेज के साथ कॉन्फिगर किया गया है।',
    supabaseReadyNote: 'Supabase Auth और PostgreSQL डेटाबेस के लिए तैयार',
    authTitleLogin: 'EventSaathi UP में साइन इन करें',
    authTitleRegister: 'नया EventSaathi UP अकाउंट बनाएं',
    authSubtitle: 'उत्तर प्रदेश के अपने जिले और भूमिका का चयन करें।',
    tabSignIn: 'साइन इन',
    tabRegister: 'रजिस्टर करें',
    selectAccountType: 'अकाउंट का प्रकार',
    fullName: 'पूरा नाम',
    emailAddress: 'ईमेल पता',
    phoneNumber: 'मोबाइल नंबर',
    districtLabel: 'यूपी जिला',
    cityLabel: 'शहर / कस्बा',
    pincodeLabel: 'पिन कोड',
    passwordLabel: 'पासवर्ड',
    createAccountBtn: 'अकाउंट बनाएं',
    signInBtn: 'डैशबोर्ड में प्रवेश करें',
    quickDemoAccess: 'त्वरित रोल प्रीव्यू (सैंपल अकाउंट्स)',
    quickDemoHint: 'ग्राहक, वेंडर, वर्कर या एडमिन भूमिका में तुरंत स्विच करें।',
    noOtpNotice: 'प्रोटोटाइप लॉगिन: उत्तर प्रदेश के लिए विशेष, OTP की आवश्यकता नहीं।',
    planEventTitle: 'उत्तर प्रदेश में अपना संपूर्ण इवेंट प्लान करें',
    planEventSubtitle: 'यूपी के विभिन्न जिलों से सेवाएं चुनें, अनुमानित बजट देखें और वेंडर्स को बुकिंग भेजें।',
    eventTitleLabel: 'इवेंट का नाम (जैसे: लखनऊ शाही विवाह)',
    eventDateLabel: 'इवेंट की तारीख',
    eventVenueLabel: 'वेन्यू का नाम और जिला',
    eventTypeLabel: 'इवेंट का प्रकार',
    selectVendorsPrompt: 'विभिन्न जिलों से वेंडर चुनें:',
    estimatedBudget: 'कुल अनुमानित बजट',
    bookAllSelectedVendors: 'सभी चयनित वेंडर एक साथ बुक करें',
    eventDashboardTitle: 'मेरा यूपी इवेंट डैशबोर्ड',
    customerDashTitle: 'ग्राहक और इवेंट डैशबोर्ड',
    customerDashSubtitle: 'यूपी वेडिंग वेंडर खोजें, पोर्टफोलियो देखें और जिलों में अपनी बुकिंग ट्रैक करें।',
    searchBusinessesPlaceholder: 'वेंडर का नाम या जिला खोजें...',
    bookingHistoryTitle: 'मेरी बुकिंग और इवेंट अनुरोध',
    sampleDataTag: 'सैंपल प्रोटोटाइप डेटा',
    noBookingsFound: 'कोई बुकिंग नहीं मिली।',
    requestBooking: 'बुकिंग अनुरोध भेजें',
    cancelBooking: 'बुकिंग रद्द करें',
    requestRefund: 'रिफंड अनुरोध',
    ownerDashTitle: 'यूपी व्यवसाय मालिक / वेंडर डैशबोर्ड',
    ownerDashSubtitle: 'अपना बिजनेस प्रोफाइल, सर्विस पैकेज और मल्टी-डिस्ट्रिक सर्विस कवरेज प्रबंधित करें।',
    tabOverviewBookings: 'बुकिंग और ऑर्डर',
    tabPackagesPricing: 'पैकेज और कीमतें',
    tabPhotosVideos: 'फोटो और वीडियो',
    tabBusinessProfile: 'बिजनेस प्रोफाइल',
    tabVerification: 'वेरिफिकेशन और KYC',
    addOfflineBooking: 'ऑफलाइन बुकिंग जोड़ें',
    acceptOrder: 'स्वीकार करें',
    rejectOrder: 'अस्वीकार करें',
    addNewPackage: 'नया पैकेज जोड़ें',
    uploadMediaTitle: 'फोटो या वीडियो अपलोड करें',
    saveProfile: 'प्रोफाइल सहेजें',
    submitVerification: 'सत्यापन के लिए दस्तावेज सबमिट करें',
    verificationPending: 'सत्यापन प्रशासनिक समीक्षाधीन है',
    verificationApproved: 'सत्यापित यूपी व्यवसाय प्रदाता',
    referralCodeLabel: 'आपका यूनिक बिजनेस रेफरल कोड',
    serviceCoverageLabel: 'सर्विस कवरेज जिले (मल्टी-डिस्ट्रिक)',
    workerDashTitle: 'यूपी वर्कर जॉब मार्केटप्लेस डैशबोर्ड',
    workerDashSubtitle: 'अपनी मजदूरी अपेक्षा, उपलब्ध तारीखें और मल्टी-डिस्ट्रिक काम के आमंत्रण प्रबंधित करें।',
    workCategoryLabel: 'कार्य भूमिका',
    experienceYearsLabel: 'अनुभव (वर्ष)',
    dailyWageLabel: 'दैनिक मजदूरी अपेक्षा (₹)',
    availableDatesTitle: 'आगामी उपलब्ध तारीखें',
    availableDatesHint: 'उपलब्ध या व्यस्त बदलने के लिए तारीख पर टैप करें।',
    workRequestsTitle: 'काम के नए अनुरोध',
    acceptShift: 'शिफ्ट स्वीकार करें',
    declineShift: 'मना करें',
    adminTitle: 'उत्तर प्रदेश एडमिनिस्ट्रेशन पैनल',
    adminSubtitle: 'सभी 75 यूपी जिले, सर्विस कैटेगरी और वेंडर वेरिफिकेशन प्रबंधित करें।',
    adminTabVerifications: 'वेंडर वेरिफिकेशन',
    adminTabDistricts: '75 यूपी जिले की निर्देशिका',
    adminTabComplaints: 'शिकायतें और रिपोर्ट',
    approveVendor: 'स्वीकृत और सत्यापित करें',
    rejectVendor: 'सत्यापन अस्वीकार करें',
    resolveComplaint: 'हल किया गया चिह्नित करें',
    bookingPageTitle: 'सर्विस बुकिंग अनुरोध',
    bookingPageSubtitle: 'पारदर्शी कीमत और एडवांस विवरण के साथ अपनी इवेंट तारीख बुक करें।',
    customerDetails: 'ग्राहक का विवरण',
    eventDetails: 'इवेंट का विवरण',
    eventDate: 'इवेंट की तारीख',
    eventLocation: 'स्थान और जिला',
    eventType: 'इवेंट का प्रकार',
    selectedBusiness: 'चयनित वेंडर / व्यवसाय',
    selectedPackage: 'चयनित पैकेज',
    priceBreakdown: 'कीमत और एडवांस विवरण',
    packagePrice: 'पैकेज की कीमत',
    bookingAdvance: 'सुझावित एडवांस',
    balanceAtEvent: 'इवेंट पर शेष राशि',
    bookingStatusLabel: 'बुकिंग स्थिति',
    submitBookingRequest: 'बुकिंग अनुरोध सबमिट करें',
    noOnlinePaymentNote: 'डेमो मोड: वास्तविक पेमेंट गेटवे जुड़ने तक ऑनलाइन भुगतान अक्षम है।',
    bookingConfirmedBanner: 'बुकिंग अनुरोध सबमिट हो गया! प्रत्येक वेंडर स्वतंत्र रूप से इसकी पुष्टि करेगा।',
    available: 'Available',
    busy: 'Busy',
    pending: 'Pending',
    confirmed: 'Confirmed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
    completed: 'Completed',
    draft: 'Draft',
    accepted: 'Accepted',
    declined: 'Declined',
    eventsLabel: 'events',
    packagesLabel: 'packages',
    photosVideosLabel: 'Photos & Videos',
    contactLabel: 'Contact',
    close: 'बंद करें',
    signOut: 'साइन आउट',
    settingsTitle: 'ऐप सेटिंग्स और एंड्रॉइड APK',
    downloadAndroidApk: 'एंड्रॉइड ऐप (APK) डाउनलोड करें',
    apkVersionLabel: 'संस्करण',
    apkReleaseDateLabel: 'रिलीज की तारीख',
    apkFileSizeLabel: 'फ़ाइल का साइज़',
    updateAvailableBadge: 'नया अपडेट उपलब्ध है!',
    apkComingSoon: 'एंड्रॉइड APK जल्द आ रहा है',
    apkComingSoonDesc: 'आधिकारिक सत्यापित EventSaathi APK अंतिम परीक्षण में है।',
    downloadNow: 'अभी APK डाउनलोड करें',
    referralStatsTitle: 'आपके रेफरल और आमंत्रण आंकड़े',
    totalReferrals: 'कुल रेफरल',
    inviteClicks: 'लिंक क्लिक',
    referralEarnings: 'रेफरल क्रेडिट / बोनस',
    copyReferralLink: 'रेफरल लिंक कॉपी करें',
    shareAppModalTitle: 'EventSaathi शेयर करें',
    shareAppSubtitle: 'उत्तर प्रदेश के प्रमुख इवेंट मार्केटप्लेस में दोस्तों और वेंडर्स को जोड़ें।',
    adminApkTab: 'APK और ऐप सेटिंग्स',
    apkUrlLabel: 'APK डाउनलोड URL (सुरक्षित HTTPS)',
    saveChanges: 'परिवर्तन सहेजें',
    googleDriveSync: 'गूगल ड्राइव क्लाउड बैकअप',
    connectDrive: 'गूगल ड्राइव कनेक्ट करें',
    backupToDrive: 'ड्राइव में बुकिंग और डेटा बैकअप करें',
    viewDriveBackups: 'गूगल ड्राइव बैकअप देखें',
  },
};
