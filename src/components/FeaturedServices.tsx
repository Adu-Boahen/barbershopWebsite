import React from 'react';
import { Clock, ArrowRight, Scissors } from 'lucide-react';
import { Service } from '../types';

interface FeaturedServicesProps {
  services: Service[];
  onSelectService: (service: Service) => void;
  onViewAll: () => void;
}

export const FeaturedServices: React.FC<FeaturedServicesProps> = ({
  services,
  onSelectService,
  onViewAll,
}) => {
  const featured = services.slice(0, 4);

  return (
    <section className="py-20 bg-[#111111] border-t border-[#3C3C3C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-2">
              <Scissors className="w-3.5 h-3.5 rotate-45" />
              <span>Tailored Craftsmanship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FFFFFF]">
              Featured Barbering Services
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-[#FFFFFF] transition-colors group cursor-pointer"
          >
            <span>View Complete Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((service) => (
            <div
              key={service.id}
              className="group bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] hover:border-[#D4AF37]/60 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image_url}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B] via-transparent to-transparent opacity-80" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-[#111111]/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#D4AF37] border border-[#3C3C3C]">
                  {service.category}
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 bg-[#D4AF37] text-[#111111] px-3 py-1 rounded-lg font-bold text-sm shadow-md">
                  ${service.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#CFCFCF] mt-2 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#3C3C3C] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#CFCFCF] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{service.duration} mins</span>
                  </div>

                  <button
                    onClick={() => onSelectService(service)}
                    className="px-3.5 py-1.5 bg-[#D4AF37]/10 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#111111] text-xs font-bold rounded-lg border border-[#D4AF37]/40 transition-all cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
