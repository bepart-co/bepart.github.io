import React from 'react';
import { MapPin, ArrowRight, Tag, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Partner {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  location: string;
  locationLabel: string;
  type: string;
  typeLabel: string;
  budget: number;
  budgetLabel: string;
  description: string;
  image: string;
  logo: string;
}

interface PartnerCardProps {
  partner: Partner;
  isGridView: boolean;
}

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner, isGridView }) => {
  if (isGridView) {
    return (
      <Link to={`/partner/${partner.id}`} state={{ fromCardId: `card-partner-${partner.id}` }} id={`card-partner-${partner.id}`} className="block h-full">
        <div className="partner-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group flex flex-col h-full">
          {/* Top: Image Container */}
          <div className="relative h-48 overflow-hidden">
            <img 
              src={partner.image} 
              alt={partner.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 bg-teal-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-sm">
                {partner.categoryLabel}
              </span>
            </div>
          </div>

          {/* Bottom Details */}
          <div className="p-6 flex-grow flex flex-col relative">
            {/* Floating Logo */}
            <div className="absolute -top-10 right-6 w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-md bg-white">
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 pr-16 line-clamp-1">{partner.name}</h3>
            
            <div className="flex items-center text-gray-500 text-sm mb-4">
              <MapPin size={16} className="mr-1 text-teal-500" />
              <span>{partner.locationLabel}</span>
            </div>

            <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-grow">
              {partner.description}
            </p>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Бюджет</span>
                <span className="text-lg font-bold text-teal-600">{partner.budgetLabel}</span>
              </div>
              <div className="flex items-center text-teal-500 font-medium group-hover/btn:text-teal-600 transition-colors group/btn">
                Смотреть <ArrowRight size={16} className="ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // List View
  return (
    <Link to={`/partner/${partner.id}`} state={{ fromCardId: `card-partner-${partner.id}` }} id={`card-partner-${partner.id}`} className="block">
      <div className="partner-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col sm:flex-row group">
        {/* Left: Image Container */}
        <div className="relative w-full sm:w-48 h-48 sm:h-auto min-h-[8rem] flex-shrink-0 overflow-hidden">
          <img 
            src={partner.image} 
            alt={partner.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 sm:bg-gradient-to-r sm:from-transparent sm:to-black/20 to-transparent"></div>
        </div>

        {/* Right: Details */}
        <div className="p-6 flex-grow flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{partner.name}</h3>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-teal-50 text-teal-700 border border-teal-100">
                  <Tag size={12} className="mr-1.5" />
                  {partner.categoryLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">
                  <MapPin size={12} className="mr-1.5" />
                  {partner.locationLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-100">
                  <Briefcase size={12} className="mr-1.5" />
                  {partner.typeLabel}
                </span>
              </div>
            </div>
            
            {/* Logo */}
            <div className="hidden sm:block w-12 h-12 rounded-full border-2 border-gray-100 overflow-hidden flex-shrink-0">
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-6">
            {partner.description}
          </p>

          {/* Bottom Row */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Бюджет</span>
              <span className="text-lg font-bold text-teal-600">{partner.budgetLabel}</span>
            </div>
            <div className="px-5 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-medium rounded-lg shadow-sm group-hover:shadow-md group-hover:shadow-teal-500/20 transition-all transform group-hover:-translate-y-0.5">
              Смотреть
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
