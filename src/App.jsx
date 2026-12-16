import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import { TopBar } from './components/layout/TopBar';
import { Footer } from './components/layout/Footer';
import { FloatingDock } from './components/layout/FloatingDock';
import { HomePage } from './pages/HomePage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GraphicsPage } from './pages/GraphicsPage';
import { GraphicDetailPage } from './pages/GraphicDetailPage';
import { ResumePage } from './pages/ResumePage';
import { StudioPage } from './pages/StudioPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="relative min-h-screen pb-28">
          {/* Exact subtle cobalt top radial glow from aayush-vaghela.vercel.app */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[80vh]"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37, 99, 235, 0.035), transparent 70%)',
            }}
          />

          <TopBar />

          <main id="main-content" role="main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/web-development" element={<WebDevelopmentPage />} />
              <Route path="/project/:slug" element={<ProjectDetailPage />} />
              <Route path="/graphics" element={<GraphicsPage />} />
              <Route path="/graphics/:slug" element={<GraphicDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/studio" element={<StudioPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
          <FloatingDock />
        </div>
      </BrowserRouter>
    </PortfolioProvider>
  );
}

export default App;
