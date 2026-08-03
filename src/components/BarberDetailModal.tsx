import React from 'react';
import { X, Star, Award, Calendar, Clock, CheckCircle, Quote } from 'lucide-react';
import { Barber, Review } from '../types';

interface BarberDetailModalProps {
  barber: Barber | null;
  reviews: Review[];
  onClose: () => void;
  onBookWithBarber: (barber: Barber) => void;
}

export const BarberDetailModal: React.FC<BarberDetailModalProps> = ({
  barber,
  reviews,
  onClose,
  onBookWithBarber,
}) => {
  if (!barber) return null;

  const barberReviews = reviews.filter(
    r => r.barber_id === barber.id && r.status === 'approved'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-[#CFCFCF] hover:text-[#FFFFFF] bg-[#111111]/80 rounded-full border border-[#3C3C3C] cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scroll Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-[#3C3C3C]">
            <img
              src={barber.image_url}
              alt={barber.name}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-[#D4AF37]/50 shadow-xl shrink-0"
              referrerPolicy="no-referrer"
            />

            <div className="space-y-2 text-center sm:text-left flex-1">
              <span className="inline-block px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold rounded-full border border-[#D4AF37]/30">
                {barber.specialty}
              </span>

              <h2 className="text-3xl font-serif font-bold text-[#FFFFFF]">
                {barber.name}
              </h2>

              <div className="flex items-center justify-center sm:justify-start gap-4 text-xs text-[#CFCFCF]">
                <div className="flex items-center gap-1 text-[#D4AF37] font-bold">
                  <Star className="w-4 h-4 fill-[#D4AF37]" />
                  <span className="text-sm">{barber.rating.toFixed(2)}</span>
                  <span className="text-[#CFCFCF]/60">({barber.review_count} client reviews)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1 font-semibold text-[#CFCFCF]">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>{barber.experience} Years Experience</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onBookWithBarber(barber);
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Session With {barber.name.split(' ')[0]}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="space-y-2">
            <h3 className="text-sm font-serif font-bold text-[#D4AF37] uppercase tracking-wider">
              Biography &amp; Craftsmanship
            </h3>
            <p className="text-xs text-[#CFCFCF] leading-relaxed font-sans">
              {barber.bio}
            </p>
          </div>

          {/* Working Schedule */}
          <div className="space-y-3 bg-[#2B2B2B] p-4 rounded-2xl border border-[#3C3C3C]">
            <h3 className="text-xs font-serif font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Standard Availability &amp; Hours</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-[#111111] p-2.5 rounded-lg border border-[#3C3C3C] text-center">
                <span className="block text-[#CFCFCF]/70 text-[10px]">Mon - Fri</span>
                <span className="text-[#D4AF37] font-semibold">09:00 - 19:00</span>
              </div>
              <div className="bg-[#111111] p-2.5 rounded-lg border border-[#3C3C3C] text-center">
                <span className="block text-[#CFCFCF]/70 text-[10px]">Saturday</span>
                <span className="text-[#D4AF37] font-semibold">08:00 - 18:00</span>
              </div>
              <div className="bg-[#111111] p-2.5 rounded-lg border border-[#3C3C3C] text-center">
                <span className="block text-[#CFCFCF]/70 text-[10px]">Sunday</span>
                <span className="text-[#D4AF37] font-semibold">10:00 - 17:00</span>
              </div>
              <div className="bg-[#111111] p-2.5 rounded-lg border border-[#3C3C3C] text-center flex flex-col justify-center">
                <span className="block text-emerald-400 font-bold text-[11px]">Accepting Appointments</span>
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            <h3 className="text-sm font-serif font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-2">
              <Quote className="w-4 h-4" />
              <span>Recent Client Feedback</span>
            </h3>

            {barberReviews.length === 0 ? (
              <p className="text-xs text-[#CFCFCF]/60 italic">No client reviews submitted yet for this master barber.</p>
            ) : (
              <div className="space-y-3">
                {barberReviews.map((rev) => (
                  <div key={rev.id} className="bg-[#2B2B2B] p-4 rounded-xl border border-[#3C3C3C] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#FFFFFF]">{rev.customer_name}</span>
                        <CheckCircle className="w-3 h-3 text-[#D4AF37]" />
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < rev.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#3C3C3C]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#CFCFCF] italic">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
