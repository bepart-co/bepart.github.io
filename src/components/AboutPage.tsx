import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, ShieldCheck, Clock, Linkedin, Github, Send } from 'lucide-react';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col font-sans bg-gray-50 text-gray-900 selection:bg-teal-500/30">
      <main className="flex-grow pt-24 pb-16 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-cyan-200/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Hero Section */}
          <section className="text-center py-16 md:py-24">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Меняем <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Event-индустрию</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto font-light">
              BEPART — это место, где отличные идеи находят надежных партнеров.
            </p>
          </section>

          {/* Meet the Founders */}
          <section className="mb-24">
            <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Познакомьтесь с основателями</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Founder 1 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
                <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden border-4 border-white shadow-sm">
                  <img src="https://picsum.photos/seed/founder1/200/200" alt="Founder 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">[Имя основателя]</h3>
                <p className="text-teal-600 font-medium mb-4">[Сооснователь / Технический и ИИ-лид]</p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Объединяет глубокую техническую экспертизу в области ИИ и разработки ПО с 1.5 годами практического опыта организации масштабных студенческих мероприятий. Стремится решить те самые логистические кошмары, с которыми мы сталкивались ежедневно.
                </p>
              </div>

              {/* Founder 2 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
                <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden border-4 border-white shadow-sm">
                  <img src="https://picsum.photos/seed/founder2/200/200" alt="Founder 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">[Имя основателя]</h3>
                <p className="text-teal-600 font-medium mb-4">[Сооснователь / Продукт и Операции]</p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Обладает сильным бэкграундом в кибербезопасности и управлении продуктами, в сочетании с 1.5 годами навигации в хаотичном ландшафте спонсорства студенческих мероприятий и координации подрядчиков.
                </p>
              </div>

            </div>
          </section>

          {/* Our Story / The Mission */}
          <section className="mb-24">
            <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl">
              <h2 className="text-3xl font-bold mb-8 text-slate-900 flex items-center gap-3">
                <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
                Наша история
              </h2>
              <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                <p>
                  BEPART не был просто случайной идеей; он родился из реальных, практических болевых точек. Мы воочию увидели, насколько фрагментированным и неэффективным стал процесс организации мероприятий.
                </p>
                <p>
                  После 1.5 лет практического опыта организации студенческих мероприятий, борьбы с постоянным хаосом координации людей, поиска надежных спонсоров и управления логистикой, абсолютная необходимость в лучшем инструменте стала очевидной. Бесконечные таблицы, письма без ответа и суета в последнюю минуту лишали радости создания незабываемых впечатлений.
                </p>
                <p>
                  Мы создали BEPART, чтобы изменить это. Платформа заменяет ручной, разочаровывающий поиск умным алгоритмом ИИ-мэтчинга для автоматизации рутины. Мы связываем нужных людей в нужное время, позволяя профессионалам event-индустрии сосредоточиться на том, что они делают лучше всего: создании невероятных мероприятий.
                </p>
              </div>
            </div>
          </section>

          {/* Why BEPART? (Values Grid) */}
          <section className="mb-24">
            <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Почему BEPART?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Card 1 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-8 hover:bg-white shadow-md hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <BrainCircuit className="text-teal-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Умный ИИ-мэтчинг</h3>
                <p className="text-slate-600 leading-relaxed">
                  Наш алгоритм берет на себя тяжелую работу по поиску именно тех людей, которые вам нужны. Перестаньте искать вслепую и позвольте нашей интеллектуальной системе найти идеальных спонсоров, подрядчиков и партнеров для ваших конкретных нужд.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-8 hover:bg-white shadow-md hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="text-cyan-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Безопасность и доверие</h3>
                <p className="text-slate-600 leading-relaxed">
                  Мы уделяем приоритетное внимание защите ваших данных и обеспечиваем безопасную среду для прозрачных профессиональных взаимодействий. Каждая связь строится на фундаменте проверенного доверия.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-8 hover:bg-white shadow-md hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="text-teal-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Экономия времени</h3>
                <p className="text-slate-600 leading-relaxed">
                  Сосредоточьтесь на устранении хаоса и ускорении процесса организации. Мы оптимизируем коммуникацию и логистику, чтобы вы могли запускаться быстрее и с меньшим стрессом.
                </p>
              </div>

            </div>
          </section>

          {/* Bottom Call to Action (CTA) */}
          <section className="text-center py-16 bg-gradient-to-b from-transparent to-teal-50 rounded-3xl border border-teal-100">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
              Готовы создать что-то невероятное вместе?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/" 
                state={{ targetSection: 'partner-search' }}
                className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transform hover:-translate-y-1"
              >
                Найти партнера
              </Link>
              <Link 
                to="/" 
                state={{ targetSection: 'event-search' }}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-slate-900 font-semibold rounded-xl border border-slate-200 transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-1"
              >
                Разместить мероприятие
              </Link>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
