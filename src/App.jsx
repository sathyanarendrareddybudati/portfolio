import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Preloader from './components/Preloader';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubActivity from './components/GitHubActivity';
import Services from './components/Services';
import DevOpsConsole from './components/DevOpsConsole';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ApplicationTracker from './components/ApplicationTracker';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Client-side route detector
  const [currentRoute, setCurrentRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      const hash = window.location.hash;
      return path === '/tracker' || hash === '#tracker' ? 'tracker' : 'home';
    }
    return 'home';
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      setCurrentRoute(path === '/tracker' || hash === '#tracker' ? 'tracker' : 'home');
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // Global keyboard shortcut: Ctrl+Shift+A or Cmd+Shift+A to toggle Tracker
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a' || e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        setCurrentRoute((prev) => {
          const next = prev === 'tracker' ? 'home' : 'tracker';
          if (next === 'tracker') {
            window.history.pushState(null, '', '/tracker');
          } else {
            window.history.pushState(null, '', '/');
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigateToTracker = () => {
    window.history.pushState(null, '', '/tracker');
    setCurrentRoute('tracker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    window.history.pushState(null, '', '/');
    setCurrentRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-[#07070a] text-slate-100 relative selection:bg-red-500 selection:text-white transition-colors duration-300">
          {/* Preloader */}
          <AnimatePresence>
            {loading && <Preloader onComplete={() => setLoading(false)} />}
          </AnimatePresence>

          {/* Interactive Background Particle & Nebula System */}
          <ParticleCanvas />

          {/* In-Browser PDF Resume Preview Modal */}
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />

          {/* Conditional Route: Hidden Application Tracker vs Main Portfolio */}
          {currentRoute === 'tracker' ? (
            <ApplicationTracker onBack={navigateToHome} />
          ) : (
            <div className="relative z-10 flex flex-col min-h-screen">
              <Navbar onResumeOpen={() => setIsResumeOpen(true)} />
              <main className="flex-grow">
                <Hero onResumeOpen={() => setIsResumeOpen(true)} />
                <About onResumeOpen={() => setIsResumeOpen(true)} />
                <Experience />
                <Skills />
                <Projects />
                <GitHubActivity />
                <Services />
                <DevOpsConsole
                  onResumeOpen={() => setIsResumeOpen(true)}
                  onOpenTracker={navigateToTracker}
                />
                <Contact />
              </main>
              <Footer onOpenTracker={navigateToTracker} />
            </div>
          )}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
