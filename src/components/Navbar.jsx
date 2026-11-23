import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, FileText, Send, ChevronRight, Globe, Sun, Moon } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onResumeOpen }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme, isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.experience, href: '#experience' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.github, href: '#github' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const toggleSound = () => {
    const newState = sound.toggle();
    setSoundOn(newState);
    if (newState) sound.playClick();
  };

  const handleLanguageSwitch = () => {
    sound.playClick();
    toggleLanguage();
  };

  const handleThemeSwitch = () => {
    sound.playClick();
    toggleTheme();
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    sound.playClick();
    setMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
    document.body.style.touchAction = 'unset';

    setTimeout(() => {
      if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'py-2.5 sm:py-3 shadow-xl' : 'py-3.5 sm:py-5'}`}>
        {/* Background blur container */}
        <div className={`absolute inset-0 transition-all duration-300 pointer-events-none ${scrolled ? (isDark ? 'bg-[#07070a]/92 backdrop-blur-xl border-b border-red-500/15' : 'bg-white/92 backdrop-blur-xl border-b border-slate-200 shadow-sm') : 'bg-transparent'}`} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-10">
          
          {/* Brand Logo */}
          <a 
            href="#home" 
            onClick={(e) => scrollToSection(e, '#home')}
            className="group flex items-center gap-2 focus:outline-none py-1"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-red-950 border border-red-500/50 flex items-center justify-center font-bold font-mono text-white text-base shadow-neon-red-sm group-hover:scale-105 transition-transform">
              S
            </div>
            <span className="text-xl font-bold font-display tracking-wider text-white">
              <span className="text-red-500">S</span>ATYA<span className="text-red-500">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => sound.playHover()}
                onClick={(e) => scrollToSection(e, link.href)}
                className="px-3 py-1 text-xs font-semibold tracking-wider text-neutral-300 hover:text-white hover:text-glow-red transition-all duration-200 relative group shrink-0"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-red-500 transition-all duration-200 group-hover:w-3/4 rounded-full shadow-neon-red-sm" />
              </a>
            ))}
          </nav>

          {/* Right Desktop CTA Actions */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Theme Toggle (Dark / Light) */}
            <button
              onClick={handleThemeSwitch}
              onMouseEnter={() => sound.playHover()}
              className="p-2 rounded-full text-neutral-400 hover:text-red-400 hover:bg-white/[0.05] border border-white/[0.08] transition-colors"
              title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Language Switcher Pill */}
            <button
              onClick={handleLanguageSwitch}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono font-bold text-neutral-300 hover:text-white transition-all"
              title="Toggle English / Français"
            >
              <Globe className="w-3.5 h-3.5 text-red-400" />
              <span className={lang === 'EN' ? 'text-red-400 font-bold' : 'text-neutral-500'}>EN</span>
              <span className="text-neutral-600">/</span>
              <span className={lang === 'FR' ? 'text-red-400 font-bold' : 'text-neutral-500'}>FR</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              aria-label="Toggle Sound"
              className="p-2 rounded-full text-neutral-400 hover:text-red-400 hover:bg-white/[0.05] border border-white/[0.05] transition-colors"
              title={soundOn ? "Sound Effects ON" : "Sound Effects MUTED"}
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Resume Button */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                if (onResumeOpen) onResumeOpen();
              }}
              onMouseEnter={() => sound.playHover()}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-300 hover:text-white bg-white/[0.04] border border-white/[0.1] rounded-full hover:border-red-500/40 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-red-500" />
              <span>{t.nav.resume}</span>
            </button>

            {/* Contact Pill CTA */}
            <a
              href="#contact"
              onMouseEnter={() => sound.playHover()}
              onClick={(e) => scrollToSection(e, '#contact')}
              className="px-3.5 py-2 text-xs font-bold tracking-wider rounded-full btn-cyber-primary flex items-center gap-1.5 shadow-neon-red-sm"
            >
              <span>{lang === 'FR' ? 'CONTACT' : "LET'S TALK"}</span>
              <Send className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Control Buttons */}
          <div className="flex sm:hidden items-center gap-1.5">
            {/* Theme Toggle Mobile */}
            <button
              onClick={handleThemeSwitch}
              className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-neutral-300"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Language Switcher Mobile */}
            <button
              onClick={handleLanguageSwitch}
              className="px-2 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono font-bold text-neutral-300"
            >
              <span className="text-red-400">{lang}</span>
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-neutral-200 active:scale-95 transition-all focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-red-500" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`sm:hidden fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto ${isDark ? 'bg-[#07070a]/98 backdrop-blur-2xl' : 'bg-white/98 backdrop-blur-2xl text-slate-900'}`}
          >
            {/* Top Bar inside Mobile Drawer */}
            <div className="p-4 flex items-center justify-between border-b border-white/[0.08]">
              <a 
                href="#home" 
                onClick={(e) => scrollToSection(e, '#home')}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-red-950 border border-red-500/50 flex items-center justify-center font-bold font-mono text-white text-base shadow-neon-red-sm">
                  S
                </div>
                <span className="text-xl font-bold font-display tracking-wider text-white">
                  <span className="text-red-500">S</span>ATYA<span className="text-red-500">.</span>
                </span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleThemeSwitch}
                  className="p-2 rounded-full bg-white/[0.04] border border-white/10"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                </button>
                <button
                  onClick={handleLanguageSwitch}
                  className="px-2.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold text-red-400"
                >
                  {lang === 'EN' ? 'FR' : 'EN'}
                </button>
                <button
                  onClick={() => {
                    sound.playClick();
                    setMobileMenuOpen(false);
                  }}
                  aria-label="Close Navigation Menu"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-red-500 active:scale-95 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Nav Links List */}
            <div className="flex flex-col gap-1.5 p-4 flex-grow justify-center">
              <span className="text-[10px] font-mono text-neutral-500 tracking-[0.25em] uppercase mb-1">
                {lang === 'FR' ? 'NAVIGATION INTERACTIVE' : 'PROFILE NAVIGATION'}
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-bold tracking-wider text-neutral-200 active:bg-red-500/20 active:border-red-500/40 active:text-white transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-neon-red-sm" />
                    <span>{link.name}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-500" />
                </motion.a>
              ))}
            </div>

            {/* Bottom Actions inside Drawer */}
            <div className="p-4 border-t border-white/10 flex flex-col gap-2.5 bg-black/40">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                  if (onResumeOpen) onResumeOpen();
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-mono font-bold text-neutral-200 bg-white/5 rounded-xl border border-white/10 active:bg-white/10 transition-all w-full"
              >
                <FileText className="w-4 h-4 text-red-500" />
                <span>{lang === 'FR' ? 'CONSULTER LE CV (PDF)' : 'VIEW RESUME (PDF)'}</span>
              </button>

              <button
                onClick={(e) => scrollToSection(e, '#contact')}
                className="py-2.5 px-4 text-center text-xs font-bold tracking-wider rounded-xl btn-cyber-primary shadow-neon-red flex items-center justify-center gap-2 w-full"
              >
                <span>{lang === 'FR' ? 'ME CONTACTER' : "LET'S TALK"}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
