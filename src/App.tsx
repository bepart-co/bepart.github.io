/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PartnersView } from './components/PartnersView';
import { EventsView } from './components/EventsView';
import { DetailPage } from './components/DetailPage';
import { AboutPage } from './components/AboutPage';
import { ContactsPage } from './components/ContactsPage';

function HomePage({ currentView, setCurrentView }: { currentView: 'partners' | 'events', setCurrentView: (view: 'partners' | 'events') => void }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state) {
      if (location.state.hardReset || location.state.clearScroll) {
        setCurrentView('partners');
        window.scrollTo(0, 0);
        navigate(location.pathname, { replace: true, state: {} });
        return;
      } else if (location.state.scrollToCardId) {
        const targetSection = location.state.targetSection as string;
        const view = targetSection === 'partner-search' ? 'partners' : 'events';
        setCurrentView(view);
        setTimeout(() => {
          document.getElementById(location.state.scrollToCardId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
        // Clear state so it doesn't scroll again on refresh
        navigate(location.pathname, { replace: true, state: {} });
      } else if (location.state.scrollTo) {
        const view = location.state.scrollTo as 'partners' | 'events';
        setCurrentView(view);
        setTimeout(() => {
          const targetId = view === 'partners' ? 'partner-search' : 'event-search';
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        // Clear state so it doesn't scroll again on refresh
        navigate(location.pathname, { replace: true, state: {} });
      } else if (location.state.targetSection) {
        const targetSection = location.state.targetSection as string;
        const view = targetSection === 'partner-search' ? 'partners' : 'events';
        setCurrentView(view);
        setTimeout(() => {
          document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        // Clear state so it doesn't scroll again on refresh
        navigate(location.pathname, { replace: true, state: {} });
      }
    }
  }, [location, navigate, setCurrentView]);

  return (
    <>
      {currentView === 'partners' ? <PartnersView setCurrentView={setCurrentView} /> : <EventsView />}
    </>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<'partners' | 'events'>('partners');

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-900 transition-colors duration-300 selection:bg-teal-500/30">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage currentView={currentView} setCurrentView={setCurrentView} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/:type/:id" element={<DetailPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

