import { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { Interactive3DBoxesBackground } from './components/ui/Interactive3DBoxesBackground';
import { TopBar } from './components/layout/TopBar';
import { Footer } from './components/layout/Footer';
import { FloatingDock } from './components/layout/FloatingDock';
import { HomePage } from './pages/HomePage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GraphicsPage } from './pages/GraphicsPage';
import { GraphicDetailPage } from './pages/GraphicDetailPage';
import { ResumePage } from './pages/ResumePage';
import { AdminPage } from './pages/AdminPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: -64, duration: 1.1 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <BrowserRouter>
          <ScrollManager />
          <Interactive3DBoxesBackground />

          <div className="relative z-10 min-h-screen pb-28">
            <TopBar />

            <main id="main-content" role="main">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/web-development" element={<WebDevelopmentPage />} />
                <Route path="/project/:slug" element={<ProjectDetailPage />} />
                <Route path="/graphics" element={<GraphicsPage />} />
                <Route path="/graphics/:slug" element={<GraphicDetailPage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/studio" element={<AdminPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>

            <Footer />
            <FloatingDock />
          </div>
        </BrowserRouter>
      </PortfolioProvider>
    </ThemeProvider>
  );
}

export default App;
