import React, { useEffect, lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PlayerProvider } from './context/PlayerContext';
import Navigation from './components/Navigation';
import MusicPlayerBar from './components/MusicPlayerBar';
import Footer from './components/Footer';

// Keep OpeningPage eager for instant zero-spinner LCP; lazy-load all secondary chapters & heavy charts/map/QR
import OpeningPage from './pages/OpeningPage';

const EvolutionPage = lazy(() => import('./pages/EvolutionPage'));
const SciencePage = lazy(() => import('./pages/SciencePage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const NumbersPage = lazy(() => import('./pages/NumbersPage'));
const CulturePage = lazy(() => import('./pages/CulturePage'));
const SpotlightPage = lazy(() => import('./pages/SpotlightPage'));
const DebatePage = lazy(() => import('./pages/DebatePage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const LibraryPage = lazy(() => import('./pages/LibraryPage'));
const PresentationPage = lazy(() => import('./pages/PresentationPage'));
const DocumentaryPage = lazy(() => import('./pages/DocumentaryPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="page-shell">
      <div className="container" style={{ paddingTop: 48, color: 'var(--text-silver)' }}>
        <span className="font-mono" style={{ fontSize: '0.85rem' }}>
          Loading exhibition chapter…
        </span>
      </div>
    </div>
  );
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
          <Suspense fallback={<PageLoader />}>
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
              <Route path="/documentary" element={<DocumentaryPage />} />
              <Route path="*" element={<OpeningPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <MusicPlayerBar />
      </HashRouter>
    </PlayerProvider>
  );
}
