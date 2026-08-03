import React from 'react';
import { Star, Award, Calendar, ChevronRight, User } from 'lucide-react';
import { Barber } from '../types';

interface FeaturedBarbersProps {
  barbers: Barber[];
  onSelectBarberForBooking: (barber: Barber) => void;
  onViewBarberProfile: (barber: Barber) => void;
  onViewAllBarbers: () => void;
}

export const FeaturedBarbers: React.FC<FeaturedBarbersProps> = ({
  barbers,
  onSelectBarberForBooking,
  onViewBarberProfile,
  onViewAllBarbers,
}) => {
  return (
    <section className="py-20 bg-[#1E1E1E] border-t border-[#3C3C3C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-2">
              Master Craftsmen
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FFFFFF]">
              Meet Our Barber Roster
            </h2>
          </div>

          <button
            onClick={onViewAllBarbers}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-[#FFFFFF] transition-colors cursor-pointer group"
          >
            <span>View All Barbers</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {barbers.slice(0, 3).map((barber) => (
            <div
              key={barber.id}
              className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] hover:border-[#D4AF37]/60 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Photo & Rating Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-md shrink-0">
                    <img
                      src={barber.image_url}
                      alt={barber.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-serif font-bold text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                      {barber.name}
                    </h3>
                    <p className="text-xs font-medium text-[#D4AF37]">
                      {barber.specialty}
                    </p>
                    
                    <div className="flex items-center gap-3 pt-1 text-xs text-[#CFCFCF]">
                      <div className="flex items-center gap-1 text-[#D4AF37] font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                        <span>{barber.rating.toFixed(2)}</span>
                        <span className="text-[#CFCFCF]/70 font-normal">({barber.review_count})</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1 text-[#CFCFCF] font-medium">
                        <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{barber.experience} yrs exp</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio snippet */}
                <p className="text-xs text-[#CFCFCF] line-clamp-3 leading-relaxed mb-6 font-sans">
                  "{barber.bio}"
                </p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#3C3C3C]">
                <button
                  onClick={() => onViewBarberProfile(barber)}
                  className="py-2.5 px-3 bg-[#111111] hover:bg-[#1E1E1E] text-[#CFCFCF] hover:text-[#D4AF37] text-xs font-semibold rounded-xl border border-[#3C3C3C] hover:border-[#D4AF37]/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>View Profile</span>
                </button>

                <button
                  onClick={() => onSelectBarberForBooking(barber)}
                  className="py-2.5 px-3 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Now</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
