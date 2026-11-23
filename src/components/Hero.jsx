import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, ShieldCheck, Cpu, FileText, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function Hero({ onResumeOpen }) {
  const { t } = useLanguage();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);

  // Role morphing animation interval inspired by the reference reel
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % t.hero.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [t.hero.roles.length]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Main Hero Card Container */}
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-2xl sm:rounded-3xl cyber-glass p-5 sm:p-10 md:p-12 border border-red-500/25 overflow-hidden shadow-2xl"
      >
        {/* Subtle Ambient Red Glow */}
        <div className="absolute -top-24 -right-24 w-64 sm:w-96 h-64 sm:h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 sm:w-96 h-64 sm:h-96 bg-red-900/15 rounded-full blur-3xl pointer-events-none" />

        {/* Diagonal Futuristic Laser Accent Line */}
        <div className="absolute top-0 right-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-red-500/30 to-transparent pointer-events-none hidden lg:block transform -skew-x-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Top Red Status Badge - Paris Tech Market Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] sm:text-xs font-mono font-bold tracking-wider sm:tracking-widest uppercase mb-4 sm:mb-6 self-start shadow-neon-red-sm"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
              <span className="truncate">{t.hero.statusBadge}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase font-display leading-[1.08] mb-2 sm:mb-3"
            >
              SATYA <span className="text-red-500 text-glow-red">NARENDRA</span>
            </motion.h1>

            {/* Subtitle with Role Morphing Animation from Reference Reel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-2 text-xs sm:text-base font-bold tracking-wider sm:tracking-widest text-neutral-300 font-mono mb-4 h-8"
            >
              <span className="text-red-500 font-extrabold">&gt;</span>
              <div className="overflow-hidden relative h-full flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="inline-block text-red-400 font-mono font-bold tracking-wider sm:tracking-widest uppercase"
                  >
                    {t.hero.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Localized Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mb-6 sm:mb-8"
            >
              {t.hero.tagline}{' '}
              <span className="text-white font-semibold">{t.hero.taglineSchool}</span>,{' '}
              {t.hero.taglineCloud}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8"
            >
              <a
                href="#projects"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="px-6 py-3.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider btn-cyber-primary flex items-center justify-center gap-2 group text-center"
              >
                <span>{t.hero.ctaWork}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  if (onResumeOpen) onResumeOpen();
                }}
                onMouseEnter={() => sound.playHover()}
                className="px-6 py-3.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider btn-cyber-secondary flex items-center justify-center gap-2 text-center"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>{t.hero.ctaResume}</span>
              </button>

              <a
                href="#contact"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="px-6 py-3.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider bg-white/[0.04] hover:bg-white/[0.08] text-neutral-300 hover:text-white border border-white/10 flex items-center justify-center gap-2 text-center transition-all"
              >
                <span>{t.hero.ctaContact}</span>
              </a>
            </motion.div>

            {/* Metadata Pills: Location & Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-xs font-mono text-neutral-400 pt-4 border-t border-white/[0.08]"
            >
              <div className="flex items-center gap-1.5 text-neutral-300">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>{t.hero.location}</span>
              </div>
              <div className="hidden sm:block text-neutral-600">|</div>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/sathyanarendrareddybudati"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => sound.playHover()}
                  onClick={() => sound.playClick()}
                  className="hover:text-red-400 transition-colors flex items-center gap-1 py-1"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/satyanarendra-reddy-b505aa192/"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => sound.playHover()}
                  onClick={() => sound.playClick()}
                  className="hover:text-red-400 transition-colors flex items-center gap-1 py-1"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Hero: Cyberpunk Portrait Container */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                transform: `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 12}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] aspect-[4/5] rounded-2xl sm:rounded-3xl p-1 bg-gradient-to-b from-red-500/40 via-red-950/20 to-neutral-900 border border-red-500/30 shadow-2xl group"
            >
              {/* Inner Cyber Frame */}
              <div className="w-full h-full rounded-[14px] sm:rounded-[22px] overflow-hidden bg-neutral-950 relative">
                {/* Generated Cyberpunk Portrait */}
                <img
                  src="/satya-hero.jpg"
                  alt="Satya Narendra Reddy - Full Stack & DevOps Engineer"
                  className="w-full h-full object-cover object-center filter saturate-110 contrast-105 group-hover:scale-105 transition-transform duration-700"
                />

                {/* Cyberpunk Vignette & Scanline Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80 pointer-events-none" />
                <div className="absolute inset-0 bg-red-950/10 mix-blend-color pointer-events-none" />

                {/* Floating Telemetry Badge Bottom */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-red-500/30 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-red-400">CREDENTIALS VERIFIED</p>
                    <p className="text-xs font-bold text-white font-mono">ISEP PARIS • CS MSC</p>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>

                {/* Floating Latency Telemetry Top Right */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-white/10 flex items-center gap-1.5 text-[9px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>PARIS NODE: 12ms</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Quantified Metrics Ribbon */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-red-500/20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {t.hero.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
              className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-red-500/30 transition-colors"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-black font-display text-white text-glow-red">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-red-400 uppercase mt-0.5 sm:mt-1">
                {stat.label}
              </div>
              <div className="text-[9px] sm:text-[11px] font-mono text-neutral-400 mt-0.5 truncate">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
