import React from 'react';
import { Calendar, Scissors, ChevronRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onViewServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onViewServices }) => {
  return (
    <section className="relative min-h-[75vh] flex items-center bg-[#111111] overflow-hidden py-16 lg:py-24">
      {/* Background Hero Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/barbershop_hero_1785081443760.jpg"
          alt="Crown & Razor Luxury Barbershop Interior"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.25] contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-8">

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
            Your Style. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#B8860B]">
              Your Barber.
            </span>{' '}
            <br />
            Your Time.
          </h1>

          {/* Description */}
          <p className="text-lg text-[#CFCFCF] leading-relaxed font-sans max-w-xl">
            Step into an elevated barbering experience where timeless craftsmanship meets modern razor precision. Book your bespoke session with master barbers in seconds.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] font-bold text-base tracking-wider uppercase rounded-xl shadow-xl shadow-[#D4AF37]/20 transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onViewServices}
              className="px-8 py-4 bg-[#1E1E1E] hover:bg-[#2B2B2B] text-[#D4AF37] font-semibold text-base tracking-wide rounded-xl border border-[#3C3C3C] hover:border-[#D4AF37]/60 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              <Scissors className="w-4 h-4 text-[#D4AF37]" />
              <span>Explore Services</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
