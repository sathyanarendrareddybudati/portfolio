import React, { useState } from 'react';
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

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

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

          {/* Main Portfolio Content */}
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
              <DevOpsConsole onResumeOpen={() => setIsResumeOpen(true)} />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
