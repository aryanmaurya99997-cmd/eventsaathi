/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { AuthScreen } from './components/AuthScreen';
import { BookingPage } from './components/BookingPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { DistrictLandingPage } from './components/DistrictLandingPage';
import { DjOwnerDashboard } from './components/DjOwnerDashboard';
import { DjProfileModal } from './components/DjProfileModal';
import { HomePage } from './components/HomePage';
import { PlanEventPage } from './components/PlanEventPage';
import { PwaShareModal } from './components/PwaShareModal';
import { SettingsModal } from './components/SettingsModal';
import { TopNav } from './components/TopNav';
import { WorkerDashboard } from './components/WorkerDashboard';
import {
  loadInitialMarketplaceState,
  MarketplaceState,
  persistMarketplaceState,
} from './services/marketplaceService';
import {
  AppSettings,
  Booking,
  BookingStatus,
  DjBusiness,
  Language,
  MultiServiceEventPlan,
  ScreenId,
  ServiceCategory,
  ServicePackage,
  UserAccount,
  WorkerProfile,
  WorkRequestStatus,
} from './types/marketplace';

export default function App() {
  const [state, setState] = useState<MarketplaceState>(() =>
    loadInitialMarketplaceState()
  );
  const [language, setLanguage] = useState<Language>('en');
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [activeDistrictPage, setActiveDistrictPage] = useState<string | null>(null);

  // Home search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [selectedCategory, setSelectedCategory] = useState<
    ServiceCategory | 'all'
  >('all');

  // Modal states
  const [inspectingBusinessId, setInspectingBusinessId] = useState<
    string | null
  >(null);
  const [bookingPrefill, setBookingPrefill] = useState<{
    businessId?: string;
    packageId?: string;
  }>({});
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  useEffect(() => {
    persistMarketplaceState(state);
  }, [state]);

  const inspectingBusiness =
    state.businesses.find((b) => b.id === inspectingBusinessId) ?? null;

  const ownerBusiness = state.businesses[0];

  const handleNavigate = (screen: ScreenId) => {
    if (screen !== 'district_page') {
      setActiveDistrictPage(null);
    }
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDistrictPage = (district: string) => {
    setActiveDistrictPage(district);
    setCurrentScreen('district_page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDashboard = () => {
    if (!state.currentUser) {
      handleNavigate('owner');
      return;
    }
    if (state.currentUser.role === 'customer') handleNavigate('customer');
    else if (state.currentUser.role === 'admin') handleNavigate('admin');
    else if (state.currentUser.role === 'dj_owner') handleNavigate('owner');
    else handleNavigate('worker');
  };

  const handleBookPackage = (biz: DjBusiness, pkg: ServicePackage) => {
    setInspectingBusinessId(null);
    setBookingPrefill({ businessId: biz.id, packageId: pkg.id });
    handleNavigate('booking');
  };

  const handleSignIn = (account: UserAccount) => {
    setState((prev) => ({ ...prev, currentUser: account }));
    if (account.role === 'customer') handleNavigate('customer');
    else if (account.role === 'admin') handleNavigate('admin');
    else if (account.role === 'dj_owner') handleNavigate('owner');
    else handleNavigate('worker');
  };

  const handleRegister = (account: UserAccount) => {
    setState((prev) => ({
      ...prev,
      accounts: [account, ...prev.accounts],
      currentUser: account,
    }));
    if (account.role === 'customer') handleNavigate('customer');
    else if (account.role === 'admin') handleNavigate('admin');
    else if (account.role === 'dj_owner') handleNavigate('owner');
    else handleNavigate('worker');
  };

  const handleSignOut = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  const handleAddBooking = (booking: Booking) => {
    setState((prev) => ({
      ...prev,
      bookings: [booking, ...prev.bookings],
    }));
  };

  const handleAddMultiEventBookings = (
    eventPlan: MultiServiceEventPlan,
    bookings: Booking[]
  ) => {
    setState((prev) => ({
      ...prev,
      multiEvents: [eventPlan, ...prev.multiEvents],
      bookings: [...bookings, ...prev.bookings],
    }));
  };

  const handleUpdateBookingStatus = (
    bookingId: string,
    status: BookingStatus
  ) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, status } : b
      ),
    }));
  };

  const handleCancelBooking = (bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ),
    }));
  };

  const handleRequestRefund = (bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, refundStatus: 'requested' } : b
      ),
    }));
  };

  const handleUpdateBusiness = (updated: DjBusiness) => {
    setState((prev) => ({
      ...prev,
      businesses: prev.businesses.map((b) =>
        b.id === updated.id ? updated : b
      ),
    }));
  };

  const handleUpdateBusinessVerification = (
    businessId: string,
    verified: boolean
  ) => {
    setState((prev) => ({
      ...prev,
      businesses: prev.businesses.map((b) =>
        b.id === businessId
          ? {
              ...b,
              verified,
              verificationStatus: verified ? 'verified' : 'rejected',
            }
          : b
      ),
    }));
  };

  const handleResolveComplaint = (complaintId: string) => {
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === complaintId ? { ...c, status: 'resolved' } : c
      ),
    }));
  };

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setState((prev) => ({
      ...prev,
      settings: newSettings,
    }));
  };

  const handleUpdateWorker = (role: string, profile: WorkerProfile) => {
    setState((prev) => ({
      ...prev,
      workers: {
        ...prev.workers,
        [role]: profile,
      },
    }));
  };

  const handleRespondWorkRequest = (
    requestId: string,
    status: WorkRequestStatus
  ) => {
    setState((prev) => ({
      ...prev,
      workRequests: prev.workRequests.map((req) =>
        req.id === requestId ? { ...req, status } : req
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <TopNav
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        language={language}
        currentUser={state.currentUser}
        onOpenDashboard={handleOpenDashboard}
        onOpenShareModal={() => setShowShareModal(true)}
        onOpenSettings={() => setShowSettingsModal(true)}
      />

      <main className="flex-1">
        {currentScreen === 'home' && (
          <HomePage
            language={language}
            onLanguageChange={setLanguage}
            businesses={state.businesses}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onSelectBusiness={(biz) => setInspectingBusinessId(biz.id)}
            onBookPackage={handleBookPackage}
            onNavigate={handleNavigate}
            onOpenShareModal={() => setShowShareModal(true)}
            onSelectDistrictPage={handleSelectDistrictPage}
          />
        )}

        {currentScreen === 'district_page' && activeDistrictPage && (
          <DistrictLandingPage
            districtName={activeDistrictPage}
            language={language}
            onLanguageChange={setLanguage}
            businesses={state.businesses}
            workers={state.workers}
            onSelectBusiness={(biz) => setInspectingBusinessId(biz.id)}
            onBookPackage={handleBookPackage}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'auth' && (
          <AuthScreen
            language={language}
            onLanguageChange={setLanguage}
            currentUser={state.currentUser}
            sampleAccounts={state.accounts}
            onSignIn={handleSignIn}
            onRegister={handleRegister}
            onSignOut={handleSignOut}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'customer' && (
          <CustomerDashboard
            language={language}
            onLanguageChange={setLanguage}
            currentUser={state.currentUser}
            businesses={state.businesses}
            bookings={state.bookings}
            multiEvents={state.multiEvents}
            onSelectBusiness={(biz) => setInspectingBusinessId(biz.id)}
            onBookPackage={handleBookPackage}
            onCancelBooking={handleCancelBooking}
            onRequestRefund={handleRequestRefund}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'plan_event' && (
          <PlanEventPage
            language={language}
            onLanguageChange={setLanguage}
            businesses={state.businesses}
            currentUser={state.currentUser}
            onAddMultiEventBookings={handleAddMultiEventBookings}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'owner' && ownerBusiness && (
          <DjOwnerDashboard
            language={language}
            onLanguageChange={setLanguage}
            currentUser={state.currentUser}
            business={ownerBusiness}
            bookings={state.bookings}
            onUpdateBusiness={handleUpdateBusiness}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onAddBooking={handleAddBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'worker' && (
          <WorkerDashboard
            language={language}
            onLanguageChange={setLanguage}
            currentUser={state.currentUser}
            workers={state.workers}
            workRequests={state.workRequests}
            onUpdateWorker={handleUpdateWorker}
            onRespondWorkRequest={handleRespondWorkRequest}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'booking' && (
          <BookingPage
            language={language}
            onLanguageChange={setLanguage}
            businesses={state.businesses}
            initialBusinessId={bookingPrefill.businessId}
            initialPackageId={bookingPrefill.packageId}
            currentUser={state.currentUser}
            onSubmitBooking={handleAddBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'admin' && (
          <AdminPanel
            language={language}
            onLanguageChange={setLanguage}
            currentUser={state.currentUser}
            businesses={state.businesses}
            workers={state.workers}
            complaints={state.complaints}
            settings={state.settings}
            onUpdateBusinessVerification={handleUpdateBusinessVerification}
            onResolveComplaint={handleResolveComplaint}
            onUpdateSettings={handleUpdateSettings}
            onNavigate={handleNavigate}
            onSelectDistrictPage={handleSelectDistrictPage}
          />
        )}
      </main>

      <DjProfileModal
        business={inspectingBusiness}
        language={language}
        onClose={() => setInspectingBusinessId(null)}
        onBookPackage={handleBookPackage}
      />

      {showShareModal && (
        <PwaShareModal
          language={language}
          onClose={() => setShowShareModal(false)}
          referralCode={ownerBusiness?.referralCode}
        />
      )}

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        language={language}
        currentUser={state.currentUser}
        settings={state.settings}
        onOpenShareModal={() => setShowShareModal(true)}
      />
    </div>
  );
}
