import React from 'react';
import { Scissors, MapPin, Phone, Mail, Clock, Instagram, Facebook, Award, Star, ShieldCheck } from 'lucide-react';
import { ShopSettings } from '../types';

interface FooterProps {
  settings: ShopSettings;
  setCurrentView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, setCurrentView }) => {
  return (
    <footer className="bg-[#111111] border-t border-[#3C3C3C] text-[#CFCFCF] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Stats Strip Moved from Hero Section */}
        <div className="py-8 px-6 mb-16 rounded-2xl bg-[#1E1E1E] border border-[#3C3C3C] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-serif font-bold text-2xl">
              <span>12+</span>
              <Award className="w-5 h-5" />
            </div>
            <p className="text-xs text-[#CFCFCF] uppercase tracking-wider font-semibold">Master Barbers</p>
          </div>

          <div className="space-y-1 sm:border-x sm:border-[#3C3C3C]">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-serif font-bold text-2xl">
              <span>4.95</span>
              <Star className="w-5 h-5 fill-[#D4AF37]" />
            </div>
            <p className="text-xs text-[#CFCFCF] uppercase tracking-wider font-semibold">Client Rating</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-serif font-bold text-2xl">
              <span>100%</span>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-xs text-[#CFCFCF] uppercase tracking-wider font-semibold">Instant Booking</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37] flex items-center justify-center text-[#111111] font-bold shadow-md">
                <Scissors className="w-5 h-5 rotate-45" />
              </div>
              <span className="text-lg font-serif font-bold text-[#FFFFFF] tracking-wider">
                CROWN <span className="text-[#D4AF37]">&amp;</span> RAZOR
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#CFCFCF]">
              Premier luxury barbershop lounge. Dedicated to timeless scissor cuts, razor skin fades, and bespoke grooming.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.social_instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#1E1E1E] border border-[#3C3C3C] flex items-center justify-center text-[#CFCFCF] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.social_facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#1E1E1E] border border-[#3C3C3C] flex items-center justify-center text-[#CFCFCF] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider text-[#D4AF37]">
              Navigation
            </h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Home Lounge
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('services')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Services &amp; Pricing
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('barbers')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Master Barbers
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('testimonials')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Client Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Opening Hours</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-[#3C3C3C] pb-1.5">
                <span className="text-[#CFCFCF]">Mon - Fri:</span>
                <span className="text-[#D4AF37] font-semibold">{settings.opening_hours.weekdays}</span>
              </div>
              <div className="flex justify-between border-b border-[#3C3C3C] pb-1.5">
                <span className="text-[#CFCFCF]">Saturday:</span>
                <span className="text-[#D4AF37] font-semibold">{settings.opening_hours.saturday}</span>
              </div>
              <div className="flex justify-between border-b border-[#3C3C3C] pb-1.5">
                <span className="text-[#CFCFCF]">Sunday:</span>
                <span className="text-[#D4AF37] font-semibold">{settings.opening_hours.sunday}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider text-[#D4AF37]">
              Location &amp; Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#D4AF37]">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#D4AF37]">
                  {settings.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-[#3C3C3C] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#CFCFCF]/70 text-[11px]">
          <p>&copy; {new Date().getFullYear()} Crown &amp; Razor Barbershop. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#FFFFFF]">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-[#FFFFFF]">Terms of Service</span>
            <span>•</span>
            <span className="text-[#D4AF37] font-mono">Supabase PostgreSQL Enabled</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
