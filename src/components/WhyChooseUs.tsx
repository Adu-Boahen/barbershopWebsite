import React from 'react';
import { ShieldCheck, CalendarCheck, Sparkles, Coffee, Clock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
      title: 'Master Craftsmen',
      description: 'Every barber in our lounge undergoes rigorous European and American classic barber technique certifications.',
    },
    {
      icon: <CalendarCheck className="w-6 h-6 text-[#D4AF37]" />,
      title: 'Seamless Online Booking',
      description: 'Real-time appointment availability matching with zero wait times and instant calendar sync.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
      title: 'Artisanal Products',
      description: 'We exclusively use premium organic pomades, sandalwood oils, and straight razor skin soothing tonics.',
    },
    {
      icon: <Coffee className="w-6 h-6 text-[#D4AF37]" />,
      title: 'Executive Lounge Experience',
      description: 'Enjoy complimentary espresso, single-malt whiskey, and relaxed atmosphere during your visit.',
    },
    {
      icon: <Clock className="w-6 h-6 text-[#D4AF37]" />,
      title: 'Flexible Schedules',
      description: 'Early morning to evening appointment slots tailored around your busy professional timeline.',
    },
  ];

  return (
    <section 
      className="relative py-24 bg-cover bg-center bg-no-repeat border-t border-b border-[#3C3C3C] overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Dark Overlay with subtle backdrop blur for luxury atmosphere and legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/95 via-[#111111]/85 to-[#111111]/95 backdrop-blur-[3px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
            The Crown Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FFFFFF]">
            Why Discerning Gentlemen Choose Us
          </h2>
          <p className="text-sm text-[#CFCFCF] leading-relaxed font-sans">
            We've redefined the traditional barbershop into a modern executive retreat built on precision, luxury, and punctuality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {reasons.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E1E1E]/80 backdrop-blur-md rounded-2xl border border-[#3C3C3C] p-6 hover:border-[#D4AF37]/60 hover:bg-[#2B2B2B]/90 transition-all duration-300 flex flex-col items-start space-y-4 shadow-xl group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              <h3 className="text-base font-serif font-bold text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
