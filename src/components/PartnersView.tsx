import React, { useState, useMemo } from 'react';
import { Search, Grid, List, SlidersHorizontal, ArrowRight, XCircle } from 'lucide-react';
import { partnersData } from '../data';
import { PartnerCard } from './PartnerCard';
import { HeroBackground } from './HeroBackground';

interface PartnersViewProps {
  setCurrentView: (view: 'partners' | 'events') => void;
}

export const PartnersView: React.FC<PartnersViewProps> = ({ setCurrentView }) => {
  const [isGridView, setIsGridView] = useState(true);
  
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');

  const handleReset = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setLocationFilter('all');
    setTypeFilter('all');
    setBudgetFilter('all');
  };

  const filteredPartners = useMemo(() => {
    return partnersData.filter(partner => {
      // Search filter
      const matchesSearch = 
        partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        partner.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      // Dropdown filters
      if (categoryFilter !== 'all' && partner.category !== categoryFilter) return false;
      if (locationFilter !== 'all' && partner.location !== locationFilter) return false;
      if (typeFilter !== 'all' && partner.type !== typeFilter) return false;

      // Budget filter
      if (budgetFilter !== 'all') {
        const budgetValue = parseInt(budgetFilter, 10);
        if (budgetValue === 50000 && partner.budget > 50000) return false;
        if (budgetValue === 100000 && (partner.budget <= 50000 || partner.budget > 100000)) return false;
        if (budgetValue === 500000 && (partner.budget <= 100000 || partner.budget > 500000)) return false;
        if (budgetValue === 500001 && partner.budget <= 500000) return false;
      }

      return true;
    });
  }, [searchQuery, categoryFilter, locationFilter, typeFilter, budgetFilter]);

  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradients */}
        <HeroBackground />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight animate-fade-up">
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">BEPART</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 font-light animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Цифровая платформа, объединяющая event-индустрию.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#partner-search" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center group animate-fade-up" style={{ animationDelay: '0.4s' }}>
              Найти партнера
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <button 
              onClick={() => {
                setCurrentView('events');
                setTimeout(() => {
                  document.getElementById('event-search')?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className="w-full sm:w-auto px-8 py-4 glass-panel text-teal-600 rounded-full font-semibold text-lg hover:bg-white/50 transition-all transform hover:-translate-y-1 flex items-center justify-center animate-fade-up" style={{ animationDelay: '0.5s' }}
            >
              Найти мероприятие
            </button>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="partner-search" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Найдите идеального партнера</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar (Filters) */}
          <div className="w-full lg:w-1/4">
            <div className="glass-panel rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <SlidersHorizontal size={20} className="mr-2 text-teal-500" />
                  Фильтры
                </h3>
                <button 
                  onClick={handleReset}
                  className="text-sm text-gray-500 hover:text-teal-500 transition-colors"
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
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
                  <select 
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Все категории</option>
                    <option value="food-drinks">Еда и напитки</option>
                    <option value="technology">Технологии</option>
                    <option value="marketing">Маркетинг</option>
                    <option value="decoration">Декорации</option>
                    <option value="entertainment">Развлечения</option>
                    <option value="logistics">Логистика</option>
                    <option value="venue">Площадка</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Локация</label>
                  <select 
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Все локации</option>
                    <option value="new-york">Нью-Йорк</option>
                    <option value="london">Лондон</option>
                    <option value="berlin">Берлин</option>
                    <option value="paris">Париж</option>
                    <option value="tokyo">Токио</option>
                    <option value="san-francisco">Сан-Франциско</option>
                    <option value="barcelona">Барселона</option>
                  </select>
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Тип сотрудничества</label>
                  <select 
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-gray-900"
                  >
                    <option value="all">Все типы</option>
                    <option value="b2b">B2B</option>
                    <option value="b2c">B2C</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Бюджет</label>
                  <select 
                    value={budgetFilter}
                    onChange={(e) => setBudgetFilter(e.target.value)}
                    className="custom-select w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-gray-900"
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
                Показано <span className="text-teal-600 font-bold">{filteredPartners.length}</span> партнеров
              </p>
              
              <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
                <button 
                  onClick={() => setIsGridView(true)}
                  className={`p-2 rounded-md transition-colors ${isGridView ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  aria-label="Grid View"
                >
                  <Grid size={20} />
                </button>
                <button 
                  onClick={() => setIsGridView(false)}
                  className={`p-2 rounded-md transition-colors ${!isGridView ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  aria-label="List View"
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Results Container */}
            {filteredPartners.length > 0 ? (
              <div className={isGridView ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
                {filteredPartners.map(partner => (
                  <PartnerCard key={partner.id} partner={partner} isGridView={isGridView} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 border-dashed">
                <XCircle size={48} className="text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Партнеры не найдены</h3>
                <p className="text-gray-500 text-center max-w-md">
                  Мы не смогли найти партнеров, соответствующих вашим фильтрам. Попробуйте изменить критерии поиска или сбросить фильтры.
                </p>
                <button 
                  onClick={handleReset}
                  className="mt-6 px-6 py-2 bg-teal-50 text-teal-600 font-medium rounded-lg hover:bg-teal-100 transition-colors"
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
