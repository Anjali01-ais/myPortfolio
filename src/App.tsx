import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';
import { Toast, type ToastMessage } from './components/Toast';
import { portfolioData } from './data/portfolioData';

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isHomeRoute = pathname === '/' || pathname === '/index.html';

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isHomeRoute) return;

    const sectionIds = portfolioData.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomeRoute]);

  const showToast = useCallback(
    (text: string, variant: 'info' | 'success' = 'info') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: String(Date.now()), text, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4500);
    },
    []
  );

  const handlePlaceholderClick = useCallback(
    (fieldLabel: string) => {
      showToast(
        `Placeholder URL: update "${fieldLabel}" in src/data/portfolioData.ts before publishing.`,
        'info'
      );
    },
    [showToast]
  );

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isHomeRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFound onGoHome={handleGoHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090b] text-zinc-100">
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero onPlaceholderClick={handlePlaceholderClick} />
          <About />
          <Skills />
          <Projects onPlaceholderClick={handlePlaceholderClick} />
          <Achievements />
          <Education />
          <Contact
            onPlaceholderClick={handlePlaceholderClick}
            onNotify={showToast}
          />
        </main>

        <Footer onPlaceholderClick={handlePlaceholderClick} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
