import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedServices } from './components/FeaturedServices';
import { FeaturedBarbers } from './components/FeaturedBarbers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ServicesPage } from './components/ServicesPage';
import { BarbersPage } from './components/BarbersPage';
import { BookingModal } from './components/BookingModal';
import { AuthModal } from './components/AuthModal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';

import { Barber, Service, Review, ShopSettings, UserProfile, Appointment, NotificationToast } from './types';
import { dataStore } from './lib/dataStore';
import { CheckCircle2, Mail, X } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Data collections
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [settings, setSettings] = useState<ShopSettings | null>(null);

  // Modals
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [preselectedBarber, setPreselectedBarber] = useState<Barber | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  // Toast Notification
  const [toast, setToast] = useState<NotificationToast | null>(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const user = dataStore.getCurrentUser();
    setCurrentUser(user);

    const [bList, sList, rList, stg] = await Promise.all([
      dataStore.getBarbers(),
      dataStore.getServices(),
      dataStore.getReviews(),
      dataStore.getShopSettings(),
    ]);

    setBarbers(bList);
    setServices(sList);
    setReviews(rList);
    setSettings(stg);
  };

  const handleOpenBooking = (service: Service | null = null, barber: Barber | null = null) => {
    setPreselectedService(service);
    setPreselectedBarber(barber);
    setBookingModalOpen(true);
  };

  const handleBookingSuccess = (appointment: Appointment) => {
    // Show toast for confirmation and simulated email trigger
    showToast({
      id: `toast-${Date.now()}`,
      type: 'success',
      title: 'Appointment Booked & Email Triggered!',
      message: `Ref #${appointment.booking_reference}: Confirmation details sent to ${appointment.customer_email}`,
    });

    // Refresh data
    dataStore.getReviews().then(setReviews);
  };

  const showToast = (toastObj: NotificationToast) => {
    setToast(toastObj);
    setTimeout(() => setToast(null), 5000);
  };

  const handleLogout = () => {
    dataStore.setCurrentUser(null);
    setCurrentUser(null);
    setCurrentView('home');
    showToast({
      id: `toast-${Date.now()}`,
      type: 'info',
      title: 'Signed Out',
      message: 'You have been signed out of your session.',
    });
  };

  // Dedicated Admin Screen
  if (currentView === 'admin-login') {
    return (
      <AdminLogin
        onAdminLoginSuccess={(adminUser) => {
          setCurrentUser(adminUser);
          setCurrentView('admin');
        }}
        onBackToSite={() => setCurrentView('home')}
      />
    );
  }

  if (currentView === 'admin' && currentUser?.role === 'admin') {
    return (
      <AdminDashboard
        currentUser={currentUser}
        onLogout={handleLogout}
        onBackToSite={() => setCurrentView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] text-[#FFFFFF] font-sans selection:bg-[#D4AF37] selection:text-[#111111] flex flex-col justify-between">
      
      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-4 z-50 max-w-sm bg-[#1E1E1E] border-2 border-[#D4AF37]/50 rounded-2xl p-4 shadow-2xl animate-in slide-in-from-top-2 duration-300 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div className="flex-1 space-y-0.5">
            <h4 className="text-xs font-bold text-[#D4AF37]">{toast.title}</h4>
            <p className="text-[11px] text-[#CFCFCF] leading-tight">{toast.message}</p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-[#CFCFCF] hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
        onLogout={handleLogout}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenBooking={() => handleOpenBooking()}
              onViewServices={() => setCurrentView('services')}
            />

            <FeaturedServices
              services={services}
              onSelectService={(service) => handleOpenBooking(service, null)}
              onViewAll={() => setCurrentView('services')}
            />

            <FeaturedBarbers
              barbers={barbers}
              onSelectBarberForBooking={(barber) => handleOpenBooking(null, barber)}
              onViewBarberProfile={(barber) => handleOpenBooking(null, barber)}
              onViewAllBarbers={() => setCurrentView('barbers')}
            />

            <WhyChooseUs />

            <Testimonials
              reviews={reviews}
              onOpenBooking={() => handleOpenBooking()}
            />
          </>
        )}

        {currentView === 'services' && (
          <ServicesPage
            services={services}
            onSelectService={(service) => handleOpenBooking(service, null)}
          />
        )}

        {currentView === 'barbers' && (
          <BarbersPage
            barbers={barbers}
            reviews={reviews}
            onSelectBarberForBooking={(barber) => handleOpenBooking(null, barber)}
          />
        )}

        {currentView === 'testimonials' && (
          <Testimonials
            reviews={reviews}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentView === 'dashboard' && currentUser && (
          <CustomerDashboard
            currentUser={currentUser}
            barbers={barbers}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}
      </main>

      {/* Main Footer */}
      {settings && <Footer settings={settings} setCurrentView={setCurrentView} />}

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        barbers={barbers}
        services={services}
        currentUser={currentUser}
        initialService={preselectedService}
        initialBarber={preselectedBarber}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          showToast({
            id: `toast-${Date.now()}`,
            type: 'success',
            title: 'Welcome Back!',
            message: `Logged in as ${user.full_name}`,
          });
        }}
      />

    </div>
  );
}
