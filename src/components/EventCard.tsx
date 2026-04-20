import React from 'react';
import { MapPin, Calendar, ArrowRight, Tag, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Event {
  id: string;
  name: string;
  type: string;
  typeLabel: string;
  location: string;
  locationLabel: string;
  budget: number;
  budgetLabel: string;
  date: string;
  description: string;
  image: string;
  logo: string;
}

interface EventCardProps {
  event: Event;
  isGridView: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, isGridView }) => {
  if (isGridView) {
    return (
      <Link to={`/event/${event.id}`} state={{ fromCardId: `card-event-${event.id}` }} id={`card-event-${event.id}`} className="block h-full">
        <div className="partner-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group flex flex-col h-full">
          {/* Top: Image Container */}
          <div className="relative h-48 overflow-hidden">
            <img 
              src={event.image} 
              alt={event.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 bg-cyan-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-sm">
                {event.typeLabel}
              </span>
            </div>
          </div>

          {/* Bottom Details */}
          <div className="p-6 flex-grow flex flex-col relative">
            {/* Floating Logo */}
            <div className="absolute -top-10 right-6 w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-md bg-white">
              <img 
                src={event.logo} 
                alt={`${event.name} logo`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 pr-16 line-clamp-1">{event.name}</h3>
            
            <div className="flex flex-col space-y-2 text-gray-500 text-sm mb-4">
              <div className="flex items-center">
                <Calendar size={16} className="mr-2 text-cyan-500" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center">
                <MapPin size={16} className="mr-2 text-cyan-500" />
                <span>{event.locationLabel}</span>
              </div>
            </div>

            <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-grow">
              {event.description}
            </p>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Бюджет</span>
                <span className="text-lg font-bold text-cyan-600">{event.budgetLabel}</span>
              </div>
              <div className="flex items-center text-cyan-500 font-medium group-hover/btn:text-cyan-600 transition-colors group/btn">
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
    <Link to={`/event/${event.id}`} state={{ fromCardId: `card-event-${event.id}` }} id={`card-event-${event.id}`} className="block">
      <div className="partner-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col sm:flex-row group">
        {/* Left: Image Container */}
        <div className="relative w-full sm:w-48 h-48 sm:h-auto min-h-[8rem] flex-shrink-0 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 sm:bg-gradient-to-r sm:from-transparent sm:to-black/20 to-transparent"></div>
        </div>

        {/* Right: Details */}
        <div className="p-6 flex-grow flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{event.name}</h3>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-100">
                  <Tag size={12} className="mr-1.5" />
                  {event.typeLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">
                  <Clock size={12} className="mr-1.5" />
                  {event.date}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">
                  <MapPin size={12} className="mr-1.5" />
                  {event.locationLabel}
                </span>
              </div>
            </div>
            
            {/* Logo */}
            <div className="hidden sm:block w-12 h-12 rounded-full border-2 border-gray-100 overflow-hidden flex-shrink-0">
              <img 
                src={event.logo} 
                alt={`${event.name} logo`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-6">
            {event.description}
          </p>

          {/* Bottom Row */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Бюджет</span>
              <span className="text-lg font-bold text-cyan-600">{event.budgetLabel}</span>
            </div>
            <div className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-medium rounded-lg shadow-sm group-hover:shadow-md group-hover:shadow-cyan-500/20 transition-all transform group-hover:-translate-y-0.5">
              Смотреть
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
