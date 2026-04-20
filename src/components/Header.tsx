import React, { useState, useEffect } from 'react';
import { Menu, X, Users, Calendar, Info, Mail, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthModal } from './AuthModal';

interface HeaderProps {
  currentView: 'partners' | 'events';
  setCurrentView: (view: 'partners' | 'events') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { id: 'partners', label: 'Партнеры', icon: <Users size={18} /> },
    { id: 'events', label: 'Мероприятия', icon: <Calendar size={18} /> },
    { id: 'about', label: 'О нас', icon: <Info size={18} /> },
    { id: 'contacts', label: 'Контакты', icon: <Mail size={18} /> },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'about') {
      navigate('/about');
    } else if (id === 'contacts') {
      navigate('/contacts');
    } else if (id === 'partners' || id === 'events') {
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
      } else {
        setCurrentView(id as 'partners' | 'events');
        setTimeout(() => {
          const targetId = id === 'partners' ? 'partner-search' : 'event-search';
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-teal-500/20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between w-full h-16">
          {/* Left: Logo */}
          <div className="shrink-0">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
            onClick={() => {
              if (location.pathname !== '/') {
                navigate('/', { replace: true, state: { hardReset: true } });
              } else {
                setCurrentView('partners');
                window.scrollTo(0, 0);
              }
            }}
          >
            <img 
              src="/logo.svg" 
              alt="BEPART Teal Knot Logo" 
              className="h-8 w-auto object-contain" 
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent leading-none">
              BEPART
            </span>
          </div>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center space-x-2 px-1 py-2 text-base font-medium transition-colors relative group whitespace-nowrap ${
                  (currentView === link.id && location.pathname === '/') || (link.id === 'about' && location.pathname === '/about') || (link.id === 'contacts' && location.pathname === '/contacts')
                    ? 'text-teal-600'
                    : 'text-gray-600 hover:text-teal-500'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 transform origin-left transition-transform duration-300 ${
                    (currentView === link.id && location.pathname === '/') || (link.id === 'about' && location.pathname === '/about') || (link.id === 'contacts' && location.pathname === '/contacts') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                ></span>
              </button>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="shrink-0 flex items-center gap-2">
            <div className="hidden md:flex items-center">
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-0.5"
              >
                <User size={18} />
                <span>Аккаунт</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-500 hover:text-teal-500 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-teal-500/20 absolute w-full animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center space-x-3 w-full px-3 py-3 rounded-md text-base font-medium ${
                  (currentView === link.id && location.pathname === '/') || (link.id === 'about' && location.pathname === '/about') || (link.id === 'contacts' && location.pathname === '/contacts')
                    ? 'bg-teal-50 text-teal-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-teal-500'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsAuthModalOpen(true);
              }}
              className="flex items-center space-x-3 w-full px-3 py-3 mt-4 rounded-md text-base font-medium bg-gradient-to-r from-teal-500 to-cyan-500 text-white"
            >
              <User size={18} />
              <span>Аккаунт</span>
            </button>
          </div>
        </div>
      )}

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  );
};
