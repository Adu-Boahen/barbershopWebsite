import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { Review } from '../types';

interface TestimonialsProps {
  reviews: Review[];
  onOpenBooking: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ reviews, onOpenBooking }) => {
  const approvedReviews = reviews.filter(r => r.status === 'approved');

  return (
    <section className="py-20 bg-[#1E1E1E] border-t border-[#3C3C3C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FFFFFF]">
            What Our Clients Say
          </h2>
          <p className="text-sm text-[#CFCFCF]">
            Read authentic feedback from gentlemen who trust Crown &amp; Razor for their signature look.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {approvedReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] p-6 flex flex-col justify-between space-y-4 shadow-xl hover:border-[#D4AF37]/50 transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-[#D4AF37]/15" />

              <div className="space-y-3">
                {/* Star Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'fill-[#D4AF37] text-[#D4AF37]'
                          : 'fill-[#1E1E1E] text-[#3C3C3C]'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs text-[#CFCFCF] leading-relaxed italic font-sans">
                  "{rev.comment}"
                </p>
              </div>

              {/* Customer Info */}
              <div className="pt-4 border-t border-[#3C3C3C] flex items-center gap-3">
                <img
                  src={rev.customer_avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'}
                  alt={rev.customer_name}
                  className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/40"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1 text-xs font-serif font-bold text-[#FFFFFF]">
                    <span>{rev.customer_name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <span className="text-[11px] text-[#CFCFCF]/70">
                    Barber: {rev.barber_name || 'Master Barber'}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Call To Action Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#111111] via-[#1E1E1E] to-[#2B2B2B] border border-[#3C3C3C] p-8 sm:p-12 overflow-hidden text-center max-w-4xl mx-auto shadow-2xl">
          <div className="relative z-10 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#FFFFFF]">
              Ready for a Fresh, Precision Cut?
            </h3>
            <p className="text-xs sm:text-sm text-[#CFCFCF] max-w-xl mx-auto leading-relaxed">
              Book your session today and experience the gold standard of barbershop craftsmanship.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-sm font-bold tracking-wider uppercase rounded-xl shadow-lg shadow-[#D4AF37]/20 transition-all cursor-pointer"
              >
                Book Your Appointment Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
