import React, { useState, useMemo } from 'react';
import { Search, Grid, List, SlidersHorizontal, XCircle } from 'lucide-react';
import { eventsData } from '../data';
import { EventCard } from './EventCard';

export const EventsView: React.FC = () => {
  const [isGridView, setIsGridView] = useState(true);
  
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');

  const handleReset = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setLocationFilter('all');
    setBudgetFilter('all');
  };

  const filteredEvents = useMemo(() => {
    return eventsData.filter(event => {
      // Search filter
      const matchesSearch = 
        event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      // Dropdown filters
      if (typeFilter !== 'all' && event.type !== typeFilter) return false;
      if (locationFilter !== 'all' && event.location !== locationFilter) return false;

      // Budget filter
      if (budgetFilter !== 'all') {
        const budgetValue = parseInt(budgetFilter, 10);
        if (budgetValue === 50000 && event.budget > 50000) return false;
        if (budgetValue === 100000 && (event.budget <= 50000 || event.budget > 100000)) return false;
        if (budgetValue === 500000 && (event.budget <= 100000 || event.budget > 500000)) return false;
        if (budgetValue === 500001 && event.budget <= 500000) return false;
      }

      return true;
    });
  }, [searchQuery, typeFilter, locationFilter, budgetFilter]);

  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300">
      {/* Catalog Section */}
      <section id="event-search" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Найдите мероприятия</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar (Filters) */}
          <div className="w-full lg:w-1/4">
            <div className="glass-panel rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <SlidersHorizontal size={20} className="mr-2 text-cyan-500" />
                  Фильтры
                </h3>
                <button 
                  onClick={handleReset}
                  className="text-sm text-gray-500 hover:text-cyan-500 transition-colors"
                >
                  Сбросить
                </button>
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Поиск</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Ключевые слова..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Event Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Тип мероприятия</label>
                  <select 
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Все типы</option>
                    <option value="conference">Конференция</option>
                    <option value="workshop">Воркшоп</option>
                    <option value="exhibition">Выставка</option>
                    <option value="festival">Фестиваль</option>
                    <option value="networking">Нетворкинг</option>
                    <option value="sports">Спорт</option>
                    <option value="hackathon">Хакатон</option>
                    <option value="business">Бизнес</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Локация</label>
                  <select 
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Все локации</option>
                    <option value="san-francisco">Сан-Франциско</option>
                    <option value="london">Лондон</option>
                    <option value="berlin">Берлин</option>
                    <option value="barcelona">Барселона</option>
                    <option value="new-york">Нью-Йорк</option>
                    <option value="tokyo">Токио</option>
                    <option value="paris">Париж</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Бюджет</label>
                  <select 
                    value={budgetFilter}
                    onChange={(e) => setBudgetFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Любой бюджет</option>
                    <option value="50000">До $50,000</option>
                    <option value="100000">$50,000 - $100,000</option>
                    <option value="500000">$100,000 - $500,000</option>
                    <option value="500001">$500,000+</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Grid (Results) */}
          <div className="w-full lg:w-3/4">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-600 font-medium mb-4 sm:mb-0">
                Показано <span className="text-cyan-600 font-bold">{filteredEvents.length}</span> мероприятий
              </p>
              
              <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
                <button 
                  onClick={() => setIsGridView(true)}
                  className={`p-2 rounded-md transition-colors ${isGridView ? 'bg-white text-cyan-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  aria-label="Grid View"
                >
                  <Grid size={20} />
                </button>
                <button 
                  onClick={() => setIsGridView(false)}
                  className={`p-2 rounded-md transition-colors ${!isGridView ? 'bg-white text-cyan-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  aria-label="List View"
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Results Container */}
            {filteredEvents.length > 0 ? (
              <div className={isGridView ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
                {filteredEvents.map(event => (
                  <EventCard key={event.id} event={event} isGridView={isGridView} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 border-dashed">
                <XCircle size={48} className="text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Мероприятия не найдены</h3>
                <p className="text-gray-500 text-center max-w-md">
                  Мы не смогли найти мероприятия, соответствующие вашим фильтрам. Попробуйте изменить критерии поиска или сбросить фильтры.
                </p>
                <button 
                  onClick={handleReset}
                  className="mt-6 px-6 py-2 bg-cyan-50 text-cyan-600 font-medium rounded-lg hover:bg-cyan-100 transition-colors"
                >
                  Очистить все фильтры
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
