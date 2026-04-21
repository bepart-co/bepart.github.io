import React, { useEffect, useState } from 'react';
import { Send, Mail, ChevronDown } from 'lucide-react';
import { SuccessPlaceholder } from './SuccessPlaceholder';

export const ContactsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Сколько стоит разместить мероприятие?",
      answer: "На этапе бета-тестирования это абсолютно бесплатно."
    },
    {
      question: "Как работает ИИ-мэтчинг?",
      answer: "Наш алгоритм анализирует целевую аудиторию, категорию и требования вашего мероприятия, чтобы предложить наиболее подходящих партнеров и спонсоров из нашей базы данных."
    },
    {
      question: "Кто может стать партнером?",
      answer: "Любой, от индивидуальных поставщиков услуг и студенческих организаций до корпоративных спонсоров, желающих поддержать мероприятия."
    }
  ];

  return (
    <div className="flex flex-col font-sans bg-gray-50 text-gray-900 selection:bg-teal-500/30">
      <main className="flex-grow pt-24 pb-16 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-200/30 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-200/30 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            
            {/* Left Column: Info & Quick Contacts */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-slate-900">
                Давайте создавать <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">невероятные мероприятия</span> вместе
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Ищете ли вы идеального спонсора, хотите предложить свои услуги или просто задать вопрос о том, как работает BEPART, мы здесь, чтобы помочь. Свяжитесь с нами по любому из каналов ниже.
              </p>

              <div className="space-y-6">
                {/* Telegram Card */}
                <a 
                  href="https://t.me/be_part" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Send className="text-cyan-500" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1 group-hover:text-cyan-600 transition-colors">@be_part</h3>
                      <p className="text-slate-500 text-sm">Самый быстрый способ связаться с основателями.</p>
                    </div>
                  </div>
                </a>

                {/* Email Card */}
                <a 
                  href="mailto:bepart.co@gmail.com" 
                  className="block bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="text-teal-500" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1 group-hover:text-teal-600 transition-colors">bepart.co@gmail.com</h3>
                      <p className="text-slate-500 text-sm">Для официальных запросов и партнерства.</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-3xl p-8 shadow-xl min-h-[500px] flex flex-col justify-center">
              {isSubmitted ? (
                <SuccessPlaceholder />
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Отправьте нам сообщение</h2>
                  <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Имя</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-slate-900 placeholder-slate-400"
                        placeholder="Ваше имя"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-slate-900 placeholder-slate-400"
                        placeholder="ваш@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Тема</label>
                      <div className="relative">
                        <select 
                          id="subject" 
                          className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-slate-900 appearance-none"
                        >
                          <option value="partner">Найти партнера</option>
                          <option value="sponsorship">Спонсорство</option>
                          <option value="university">Сотрудничество с университетом/студсоветом</option>
                          <option value="support">Техническая поддержка</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                          <ChevronDown size={18} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Сообщение</label>
                      <textarea 
                        id="message" 
                        rows={4}
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-slate-900 placeholder-slate-400 resize-none"
                        placeholder="Чем мы можем вам помочь?"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:shadow-[0_0_30px_rgba(20,184,166,0.4)] transform hover:-translate-y-0.5"
                    >
                      Отправить сообщение
                    </button>
                  </form>
                </>
              )}
            </div>

          </div>

          {/* Bottom Section: FAQ */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-center text-slate-900">Часто задаваемые вопросы</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-semibold text-slate-900 pr-8">{faq.question}</span>
                    <ChevronDown 
                      className={`text-teal-500 flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} 
                      size={20} 
                    />
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
