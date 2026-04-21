import React from 'react';
import { Mail, CheckCircle } from 'lucide-react';

interface SuccessPlaceholderProps {
  onClose?: () => void;
}

export const SuccessPlaceholder: React.FC<SuccessPlaceholderProps> = ({ onClose }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 h-full animate-fade-in">
      <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-6 shadow-sm">
        <CheckCircle className="text-teal-500" size={32} />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Спасибо за ваш интерес к BEPART!
      </h2>
      
      <p className="text-gray-600 mb-8 leading-relaxed max-w-md">
        Этот раздел сейчас находится в разработке. Мы активно работаем над новыми функциями платформы Bepart, чтобы сделать ваше взаимодействие максимально эффективным. Совсем скоро всё будет готово!
      </p>
      
      <div className="bg-gray-50 rounded-xl p-4 w-full border border-gray-100 mb-8">
        <p className="text-sm text-gray-500 mb-3">Есть вопросы или предложения? Пишите нам:</p>
        <a 
          href="mailto:bepart.co@gmail.com" 
          className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors"
        >
          <Mail size={16} className="mr-2" />
          bepart.co@gmail.com
        </a>
      </div>

      {onClose && (
        <button 
          onClick={onClose}
          className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-0.5"
        >
          Вернуться на сайт
        </button>
      )}
    </div>
  );
};
