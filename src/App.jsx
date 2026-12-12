import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PlayerProvider } from './context/PlayerContext';
import Navigation from './components/Navigation';
import MusicPlayerBar from './components/MusicPlayerBar';
import Footer from './components/Footer';

import OpeningPage from './pages/OpeningPage';
import EvolutionPage from './pages/EvolutionPage';
import SciencePage from './pages/SciencePage';
import LabPage from './pages/LabPage';
import NumbersPage from './pages/NumbersPage';
import CulturePage from './pages/CulturePage';
import SpotlightPage from './pages/SpotlightPage';
import DebatePage from './pages/DebatePage';
import QuizPage from './pages/QuizPage';
import LibraryPage from './pages/LibraryPage';
import PresentationPage from './pages/PresentationPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <PlayerProvider>
      <HashRouter>
        <ScrollToTop />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="ambient-backdrop" aria-hidden="true" />
        <Navigation />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<OpeningPage />} />
            <Route path="/evolution" element={<EvolutionPage />} />
            <Route path="/science" element={<SciencePage />} />
            <Route path="/lab" element={<LabPage />} />
            <Route path="/numbers" element={<NumbersPage />} />
            <Route path="/culture" element={<CulturePage />} />
            <Route path="/spotlight" element={<SpotlightPage />} />
            <Route path="/debate" element={<DebatePage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/present" element={<PresentationPage />} />
            <Route path="*" element={<OpeningPage />} />
          </Routes>
        </main>
        <Footer />
        <MusicPlayerBar />
      </HashRouter>
    </PlayerProvider>
  );
}
