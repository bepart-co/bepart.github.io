import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Mail, Lock, User, Briefcase } from 'lucide-react';
import { SuccessPlaceholder } from './SuccessPlaceholder';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [role, setRole] = useState<'organizer' | 'partner'>('organizer');

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setActiveTab('signin');
      setIsSubmitted(false);
      setRole('organizer');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>

        {isSubmitted ? (
          <SuccessPlaceholder onClose={onClose} />
        ) : (
          <div className="p-8">
          {/* Header & Tabs */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Добро пожаловать в BEPART</h2>
            <div className="flex p-1 bg-gray-100/80 rounded-xl">
              <button
                onClick={() => setActiveTab('signin')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  activeTab === 'signin' 
                    ? 'bg-white text-teal-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Вход
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  activeTab === 'signup' 
                    ? 'bg-white text-teal-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Регистрация
              </button>
            </div>
          </div>

          {/* Forms */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {activeTab === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Полное имя</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <User size={18} />
                  </div>
                  <input 
                    type="text" 
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-900 placeholder-gray-400"
                    placeholder="Иван Иванов"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-900 placeholder-gray-400"
                  placeholder="ivan@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Пароль</label>
                {activeTab === 'signin' && (
                  <a href="#" className="text-xs font-medium text-teal-600 hover:text-teal-500">
                    Забыли пароль?
                  </a>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-900 placeholder-gray-400"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {activeTab === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Я...</label>
                <div className="relative flex w-full p-1 bg-gray-100/80 rounded-full h-12">
                  <div 
                    className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] bg-teal-500 rounded-full transition-transform duration-300 ease-in-out shadow-sm ${
                      role === 'partner' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setRole('organizer')}
                    className={`relative z-10 flex-1 flex items-center justify-center text-sm font-semibold rounded-full transition-colors duration-300 ${
                      role === 'organizer' ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Организатор
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('partner')}
                    className={`relative z-10 flex-1 flex items-center justify-center text-sm font-semibold rounded-full transition-colors duration-300 ${
                      role === 'partner' ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Партнер
                  </button>
                </div>
                {/* Hidden input to ensure role is submitted with the form if needed */}
                <input type="hidden" name="role" value={role} />
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:shadow-[0_0_30px_rgba(20,184,166,0.4)] transform hover:-translate-y-0.5"
            >
              {activeTab === 'signin' ? 'Вход' : 'Регистрация'}
            </button>
          </form>
          
          {/* Footer */}
          <div className="mt-6 text-center text-sm text-gray-500">
            Продолжая, вы соглашаетесь с <a href="#" className="text-teal-600 hover:underline">Условиями использования</a> и <a href="#" className="text-teal-600 hover:underline">Политикой конфиденциальности</a> BEPART.
          </div>
        </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
