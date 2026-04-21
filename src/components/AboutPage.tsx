import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, LayoutDashboard, Zap, Linkedin, Github, Send } from 'lucide-react';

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
                  <img src="https://picsum.photos/seed/founder1/200/200" alt="Фёдор Козин" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">Фёдор Козин</h3>
                <p className="text-teal-600 font-medium mb-4">Сооснователь / Product & Tech Lead</p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Отвечает за разработку продукта и техническую архитектуру платформы. Имеет опыт более 2 лет в организации мероприятий, что позволяет глубоко понимать потребности пользователей и выстраивать продукт вокруг реальных задач рынка. Сочетает техническую экспертизу с практическим опытом в ивент-индустрии.
                </p>
              </div>

              {/* Founder 2 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
                <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden border-4 border-white shadow-sm">
                  <img src="https://picsum.photos/seed/founder2/200/200" alt="Максим Комарицких" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">Максим Комарицких</h3>
                <p className="text-teal-600 font-medium mb-4">Сооснователь / Partnerships & Growth Lead</p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Отвечает за развитие платформы, партнёрства и внешние коммуникации. Более 2 лет опыта в организации мероприятий и работе с брендами: выстраивание сотрудничества, переговоры и привлечение партнёров. Имеет подтверждённый опыт привлечения партнёрских интеграций на сумму свыше 1 млн ₽.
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
                  Мы создали Bepart, потому что сами столкнулись с проблемой поиска партнёров и спонсоров для мероприятий. Этот процесс оказался хаотичным: десятки холодных сообщений, отсутствие прозрачности и много упущенных возможностей. Мы поняли, что рынку не хватает удобного инструмента, который системно соединяет бренды и организаторов.
                </p>
                <p>
                  Bepart — это попытка переосмыслить, как строятся партнёрства в ивент-индустрии. Мы объединяем организаторов и компании на одной платформе, помогая им находить друг друга быстрее и точнее. С помощью технологий и умного подбора мы делаем процесс поиска партнёров более эффективным и предсказуемым.
                </p>
                <p>
                  Наша цель — создать экосистему, в которой сотрудничество становится простым и доступным, а каждое событие получает больше возможностей для роста. Мы верим, что сильные партнёрства — это ключ к развитию брендов и индустрии в целом.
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
                  <Target className="text-teal-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Умный AI-мэтчинг</h3>
                <p className="text-slate-600 leading-relaxed">
                  Мы анализируем цели, аудиторию и формат мероприятий, чтобы находить действительно релевантных партнёров. Вместо случайных откликов вы получаете точные совпадения с высоким шансом на сотрудничество. Это значит меньше игнора и больше реальных сделок.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-8 hover:bg-white shadow-md hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <LayoutDashboard className="text-cyan-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Всё в одном месте</h3>
                <p className="text-slate-600 leading-relaxed">
                  Больше не нужно разрываться между таблицами, почтой и мессенджерами. Поиск, коммуникация и управление партнёрствами происходят внутри одной платформы. Это упрощает процесс и даёт полный контроль на каждом этапе.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-8 hover:bg-white shadow-md hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="text-teal-500" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Экономия времени и ресурсов</h3>
                <p className="text-slate-600 leading-relaxed">
                  Мы автоматизируем рутинные задачи и сокращаем количество ручной работы. Ваша команда тратит меньше времени на поиск и переговоры, сосредотачиваясь на самом мероприятии. В результате — быстрее запуск и больше возможностей для роста.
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
