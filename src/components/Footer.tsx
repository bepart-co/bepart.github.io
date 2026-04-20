import React from 'react';
import { Mail, Send } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const TikTokIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === 'about') {
      navigate('/about');
    } else if (id === 'contacts') {
      navigate('/contacts');
    } else if (id === 'partners' || id === 'events') {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8 border-t border-teal-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info & Socials */}
          <div className="space-y-6">
            <Link 
              to="/" 
              replace
              state={{ hardReset: true }}
              onClick={() => window.scrollTo(0, 0)}
              className="flex-shrink-0 flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <img 
                src="/logo.svg" 
                alt="BEPART Teal Knot Logo" 
                className="h-8 w-auto object-contain" 
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent leading-none">
                BEPART
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Передовая цифровая платформа, объединяющая организаторов, спонсоров и подрядчиков для создания незабываемых мероприятий.
            </p>
            <div className="flex space-x-4">
              <a href="https://t.me/be_part" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-500 transition-colors" aria-label="Telegram">
                <Send size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors" aria-label="TikTok">
                <TikTokIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Быстрые ссылки</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" onClick={(e) => handleNavClick(e, 'partners')} className="text-gray-400 hover:text-teal-500 transition-colors flex items-center group">
                  <span className="w-2 h-2 rounded-full bg-teal-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Партнеры
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => handleNavClick(e, 'events')} className="text-gray-400 hover:text-teal-500 transition-colors flex items-center group">
                  <span className="w-2 h-2 rounded-full bg-teal-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Мероприятия
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => handleNavClick(e, 'about')} className="text-gray-400 hover:text-teal-500 transition-colors flex items-center group">
                  <span className="w-2 h-2 rounded-full bg-teal-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  О нас
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => handleNavClick(e, 'contacts')} className="text-gray-400 hover:text-teal-500 transition-colors flex items-center group">
                  <span className="w-2 h-2 rounded-full bg-teal-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Свяжитесь с нами</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Mail className="text-teal-500 flex-shrink-0" size={18} />
                <a href="mailto:bepart.co@gmail.com" className="text-gray-400 hover:text-teal-500 transition-colors">
                  bepart.co@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Send className="text-teal-500 flex-shrink-0" size={18} />
                <a href="https://t.me/be_part" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-500 transition-colors">
                  @be_part
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Платформа BEPART. Все права защищены.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-teal-500 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-teal-500 transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
