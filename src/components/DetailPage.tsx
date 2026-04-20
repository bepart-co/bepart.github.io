import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Tag, Users, DollarSign, Briefcase, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { partnersData, eventsData } from '../data';

export const DetailPage: React.FC = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const location = useLocation();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
  }, [type, id]);
  
  const isPartner = type === 'partner';
  const dataList = isPartner ? partnersData : eventsData;
  const item = dataList.find(d => d.id === id);

  if (!item) {
    return (
      <div className="flex flex-col bg-gray-50">
        <div className="flex-grow flex items-center justify-center flex-col py-24">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Не найдено</h1>
          <p className="text-gray-600 mb-8">{isPartner ? 'Партнер' : 'Мероприятие'}, которого вы ищете, не существует.</p>
          <Link to="/" state={{ scrollToCardId: location.state?.fromCardId, targetSection: isPartner ? 'partner-search' : 'event-search' }} className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  // Common properties
  const name = item.name;
  const shortDescription = item.shortDescription || item.description;
  const description = item.description;
  const imageUrls = item.imageUrls || [item.image];
  const targetAudience = item.targetAudience;
  const price = item.price;
  const audienceSize = item.audienceSize;
  const locationLabel = item.locationLabel;
  const categoryLabel = isPartner ? (item as any).categoryLabel : (item as any).typeLabel;
  const logo = item.logo;

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % imageUrls.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + imageUrls.length) % imageUrls.length);
  };

  return (
    <div className="flex flex-col bg-gray-50">
      <main className="flex-grow pb-12 pt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Link to="/" state={{ scrollToCardId: location.state?.fromCardId, targetSection: isPartner ? 'partner-search' : 'event-search' }} className="inline-flex items-center text-teal-600 hover:text-teal-700 mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Назад к {isPartner ? 'партнерам' : 'мероприятиям'}
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left: Image Gallery */}
            <div className="w-full lg:w-1/2 p-6">
              <div className="rounded-2xl overflow-hidden h-64 sm:h-96 mb-4 relative group">
                <img 
                  src={imageUrls[activeImageIndex]} 
                  alt={`${name} - Image ${activeImageIndex + 1}`} 
                  className="w-full h-full object-cover transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {imageUrls.length > 1 && (
                  <>
                    <button 
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button 
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
                      aria-label="Next image"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>
              
              {imageUrls.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
                  {imageUrls.map((url, idx) => (
                    <button
                      key={idx} 
                      onClick={() => setActiveImageIndex(idx)}
                      className={`flex-shrink-0 w-20 sm:w-24 h-20 sm:h-24 rounded-xl overflow-hidden relative cursor-pointer transition-all snap-center focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${activeImageIndex === idx ? 'border-2 border-teal-500 shadow-md scale-105' : 'border border-gray-200 opacity-70 hover:opacity-100'}`}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img 
                        src={url} 
                        alt={`${name} thumbnail ${idx + 1}`} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Details */}
            <div className="w-full lg:w-1/2 p-6 lg:p-10 flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-50 text-teal-700 mb-4">
                    <Tag size={14} className="mr-2" />
                    {categoryLabel}
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{name}</h1>
                  <div className="flex items-center text-gray-500 mb-6">
                    <MapPin size={18} className="mr-2 text-teal-500" />
                    <span className="text-lg">{locationLabel}</span>
                  </div>
                </div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-gray-100 overflow-hidden flex-shrink-0 shadow-sm">
                  <img 
                    src={logo} 
                    alt={`${name} logo`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="prose prose-teal max-w-none mb-8">
                <p className="text-lg text-gray-600 leading-relaxed">
                  {shortDescription}
                </p>
                {description !== shortDescription && (
                  <p className="text-gray-600 mt-4">
                    {description}
                  </p>
                )}
              </div>

              {/* Markers / Tags Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {targetAudience && (
                  <div className="flex items-start p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="p-2 bg-white rounded-xl shadow-sm mr-4 text-teal-500">
                      <Users size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium mb-1">Целевая аудитория</p>
                      <p className="text-gray-900 font-semibold">{targetAudience}</p>
                    </div>
                  </div>
                )}
                
                {audienceSize && (
                  <div className="flex items-start p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="p-2 bg-white rounded-xl shadow-sm mr-4 text-teal-500">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium mb-1">Охват</p>
                      <p className="text-gray-900 font-semibold">{audienceSize}</p>
                    </div>
                  </div>
                )}

                {price !== undefined && (
                  <div className="flex items-start p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="p-2 bg-white rounded-xl shadow-sm mr-4 text-teal-500">
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium mb-1">Начальная цена</p>
                      <p className="text-gray-900 font-semibold">${price.toLocaleString()}</p>
                    </div>
                  </div>
                )}

                {!isPartner && (item as any).date && (
                  <div className="flex items-start p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="p-2 bg-white rounded-xl shadow-sm mr-4 text-teal-500">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium mb-1">Дата</p>
                      <p className="text-gray-900 font-semibold">{(item as any).date}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Call to Action */}
              <div className="mt-auto pt-6 border-t border-gray-100">
                <a 
                  href="#" 
                  onClick={(e) => e.preventDefault()}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-1"
                >
                  Связаться
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
