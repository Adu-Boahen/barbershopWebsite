import React, { useState } from 'react';
import { Star, Award, Calendar, User, Search } from 'lucide-react';
import { Barber, Review } from '../types';
import { BarberDetailModal } from './BarberDetailModal';

interface BarbersPageProps {
  barbers: Barber[];
  reviews: Review[];
  onSelectBarberForBooking: (barber: Barber) => void;
}

export const BarbersPage: React.FC<BarbersPageProps> = ({
  barbers,
  reviews,
  onSelectBarberForBooking,
}) => {
  const [selectedBarberForModal, setSelectedBarberForModal] = useState<Barber | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBarbers = barbers.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#111111] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            The Master Roster
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#FFFFFF]">
            Our Master Barbers
          </h1>
          <p className="text-sm text-[#CFCFCF] leading-relaxed font-sans">
            Choose your preferred artisan. Each barber brings decades of combined expertise in razor work, fades, and traditional grooming.
          </p>
        </div>

        {/* Search Toolbar */}
        <div className="max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-[#CFCFCF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search barber name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1E1E1E] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#FFFFFF] placeholder-[#CFCFCF]/50 outline-none transition-colors"
          />
        </div>

        {/* Barbers Roster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBarbers.map((barber) => (
            <div
              key={barber.id}
              className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] hover:border-[#D4AF37]/60 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-64 rounded-xl overflow-hidden mb-5 border border-[#3C3C3C]">
                  <img
                    src={barber.image_url}
                    alt={barber.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B] via-transparent to-transparent opacity-80" />
                  
                  <span className="absolute top-3 left-3 bg-[#111111]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#D4AF37] border border-[#3C3C3C]">
                    {barber.specialty}
                  </span>

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-[#111111]/90 px-2.5 py-1 rounded-lg text-xs font-bold text-[#D4AF37] border border-[#3C3C3C]">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                    <span>{barber.rating.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <h3 className="text-xl font-serif font-bold text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                    {barber.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#CFCFCF] font-medium">
                    <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{barber.experience} Years Master Experience</span>
                  </div>
                  <p className="text-xs text-[#CFCFCF] line-clamp-3 leading-relaxed pt-2">
                    {barber.bio}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#3C3C3C]">
                <button
                  onClick={() => setSelectedBarberForModal(barber)}
                  className="py-2.5 px-3 bg-[#1E1E1E] hover:bg-[#3C3C3C] text-[#CFCFCF] hover:text-[#D4AF37] text-xs font-semibold rounded-xl border border-[#3C3C3C] transition-all cursor-pointer flex items-center justify-center gap-1.5"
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

        {/* Barber Detail Modal */}
        {selectedBarberForModal && (
          <BarberDetailModal
            barber={selectedBarberForModal}
            reviews={reviews}
            onClose={() => setSelectedBarberForModal(null)}
            onBookWithBarber={(barber) => onSelectBarberForBooking(barber)}
          />
        )}

      </div>
    </div>
  );
};
