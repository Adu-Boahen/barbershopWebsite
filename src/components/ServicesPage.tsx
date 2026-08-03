import React, { useState } from 'react';
import { Clock, Scissors, Search, Filter } from 'lucide-react';
import { Service } from '../types';

interface ServicesPageProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ services, onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Haircut', 'Fade', 'Beard', 'Combo', 'Kids', 'Luxury', 'Styling'];

  const filteredServices = services.filter((service) => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#111111] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Scissors className="w-3.5 h-3.5 rotate-45" />
            <span>Complete Grooming Menu</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#FFFFFF]">
            Our Barbering Services
          </h1>
          <p className="text-sm text-[#CFCFCF] leading-relaxed font-sans">
            Every cut and trim includes a complimentary consultation, hot towel wash, and bespoke razor finish.
          </p>
        </div>

        {/* Filter and Search Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#1E1E1E] p-4 rounded-2xl border border-[#3C3C3C]">
          
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#111111] font-bold shadow-md'
                    : 'bg-[#2B2B2B] text-[#CFCFCF] hover:bg-[#3C3C3C] hover:text-[#D4AF37] border border-[#3C3C3C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-[#CFCFCF] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#2B2B2B] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-4 py-2 text-xs text-[#FFFFFF] placeholder-[#CFCFCF]/50 outline-none transition-colors"
            />
          </div>

        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-[#1E1E1E] rounded-2xl border border-[#3C3C3C] space-y-3">
            <Filter className="w-10 h-10 text-[#CFCFCF]/40 mx-auto" />
            <h3 className="text-lg font-bold text-[#FFFFFF]">No Services Found</h3>
            <p className="text-xs text-[#CFCFCF]">Try adjusting your filter or search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] hover:border-[#D4AF37]/60 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image_url}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B] via-transparent to-transparent opacity-90" />
                    <span className="absolute top-3 left-3 bg-[#111111]/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#D4AF37] border border-[#3C3C3C]">
                      {service.category}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-[#D4AF37] text-[#111111] px-3.5 py-1 rounded-lg font-extrabold text-base shadow-lg">
                      ${service.price}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-serif font-bold text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs text-[#CFCFCF] leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-[#3C3C3C] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <Clock className="w-4 h-4 text-[#D4AF37]" />
                      <span>{service.duration} mins</span>
                    </div>

                    <button
                      onClick={() => onSelectService(service)}
                      className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      Book Service
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
