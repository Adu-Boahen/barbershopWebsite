import React, { useState } from 'react';
import { Scissors, Calendar, User, Menu, X, Database } from 'lucide-react';
import { UserProfile } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenBooking: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  currentUser,
  onOpenAuth,
  onOpenBooking,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isConnectedToSupabase = isSupabaseConfigured();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'barbers', label: 'Barbers' },
    { id: 'testimonials', label: 'Reviews' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-[#3C3C3C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-[#D4AF37] flex items-center justify-center text-[#111111] font-bold shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-300">
            <Scissors className="w-6 h-6 rotate-45" />
          </div>
          <div>
            <span className="text-xl font-serif font-bold tracking-wider text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
              CROWN <span className="text-[#D4AF37]">&amp;</span> RAZOR
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-sans font-semibold">
              Gentlemen's Barbering
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`text-sm font-medium transition-colors cursor-pointer py-1 relative ${
                currentView === item.id
                  ? 'text-[#D4AF37] font-semibold'
                  : 'text-[#CFCFCF] hover:text-[#FFFFFF]'
              }`}
            >
              {item.label}
              {currentView === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Action Buttons & Auth */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Supabase / Local Engine Status Indicator */}
          <div 
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ${
              isConnectedToSupabase 
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300' 
                : 'bg-[#1E1E1E] border-[#3C3C3C] text-[#D4AF37]'
            }`}
            title={isConnectedToSupabase ? 'Connected to live Supabase Backend' : 'Running in Standalone Local Engine mode with Supabase SQL ready'}
          >
            <Database className="w-3.5 h-3.5" />
            <span className="font-mono font-medium">{isConnectedToSupabase ? 'Supabase Connected' : 'Local Engine'}</span>
          </div>

          {/* User Account Button or Portal */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentView(currentUser.role === 'admin' ? 'admin' : 'dashboard')}
                className={`flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                  currentView === 'dashboard' || currentView === 'admin'
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#1E1E1E] border-[#3C3C3C] text-[#FFFFFF] hover:border-[#D4AF37]/50'
                }`}
              >
                {currentUser.role === 'admin' ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span>Admin Dashboard</span>
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4 text-[#D4AF37]" />
                    <span>My Dashboard</span>
                  </>
                )}
              </button>

              <button
                onClick={onLogout}
                className="text-xs text-[#CFCFCF] hover:text-[#FFFFFF] px-2 py-2 cursor-pointer transition-colors"
                title="Sign Out"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAuth}
                className="text-xs font-semibold text-[#D4AF37] hover:text-[#FFFFFF] px-3.5 py-2 rounded-xl border border-[#3C3C3C] hover:border-[#D4AF37] transition-all cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}

          {/* Book Appointment CTA */}
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-sm font-bold tracking-wide rounded-xl shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 transform active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>BOOK APPOINTMENT</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onOpenBooking}
            className="px-3.5 py-1.5 bg-[#D4AF37] text-[#111111] text-xs font-bold rounded-lg shadow-md cursor-pointer"
          >
            Book
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#CFCFCF] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E1E1E] border-b border-[#3C3C3C] px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-lg text-base font-medium ${
                  currentView === item.id
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'text-[#CFCFCF] hover:bg-[#2B2B2B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#3C3C3C] space-y-2">
            {currentUser ? (
              <>
                <button
                  onClick={() => {
                    setCurrentView(currentUser.role === 'admin' ? 'admin' : 'dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2B2B2B] text-[#D4AF37] rounded-xl text-sm font-semibold border border-[#3C3C3C]"
                >
                  <User className="w-4 h-4" />
                  <span>{currentUser.role === 'admin' ? 'Admin Control Panel' : 'My Account Dashboard'}</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center text-xs text-[#CFCFCF] py-2"
                >
                  Sign Out ({currentUser.email})
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2 bg-[#2B2B2B] text-[#D4AF37] rounded-xl text-sm font-semibold text-center border border-[#3C3C3C] cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
