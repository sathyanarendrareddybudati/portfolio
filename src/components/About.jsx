import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, Award, CheckCircle, Terminal, Code2, FileText } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function About({ onResumeOpen }) {
  const { lang, t } = useLanguage();

  const technologies = [
    'Python', 'JavaScript', 'Django', 'FastAPI', 
    'React.js', 'Node.js', 'Nest.js', 'Docker', 
    'Kubernetes', 'AWS', 'PostgreSQL', 'Elasticsearch'
  ];

  const focusAreas = [
    { 
      title: lang === 'FR' ? 'Développement Full-Stack' : 'Full-Stack Development', 
      desc: lang === 'FR' ? 'Interfaces React réactives connectées à des services robustes Django & Node.js.' : 'Building responsive React interfaces backed by robust Django & Node.js services.' 
    },
    { 
      title: lang === 'FR' ? 'Backend & Microservices' : 'Backend & Microservices', 
      desc: lang === 'FR' ? 'APIs RESTful avec temps de réponse sub-100ms, mise en cache Redis & MongoDB.' : 'Sub-100ms RESTful APIs with Redis caching, PostgreSQL & MongoDB storage.' 
    },
    { 
      title: lang === 'FR' ? 'Architecture DevOps & Cloud' : 'DevOps & Cloud Architecture', 
      desc: lang === 'FR' ? 'Conteneurs Docker, orchestration Kubernetes & intégration continue GitHub Actions.' : 'Docker containerization, Kubernetes pod orchestration & GitHub Actions CI/CD on AWS.' 
    },
    { 
      title: lang === 'FR' ? 'Pipelines Webhooks & Automatisation' : 'Webhook Pipelines & Automation', 
      desc: lang === 'FR' ? 'Notifications WhatsApp en temps réel et synchronisation e-commerce multi-marques.' : 'Real-time order notifications, WhatsApp bots, and multi-brand synchronization.' 
    }
  ];

  return (
    <section id="about" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 sm:right-10 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-red-600/10 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {t.about.tag}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          {t.about.title}<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
        
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 rounded-2xl sm:rounded-3xl cyber-glass p-5 sm:p-10 border border-white/[0.08] hover:border-red-500/30 transition-all"
        >
          {/* Bio paragraph */}
          <div className="space-y-3.5 sm:space-y-4 text-slate-300 text-xs sm:text-base leading-relaxed">
            <p className="text-white font-medium">
              {t.about.lead}
            </p>
            <p>
              {t.about.p1}
            </p>
            <p className="text-neutral-400">
              {t.about.p2}
            </p>
            <p className="text-red-400 font-mono text-xs sm:text-sm pt-2">
              &gt; {t.about.p3}
            </p>
          </div>

          {/* TECHNOLOGIES Pills */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10">
            <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] text-red-400 uppercase mb-3">
              CORE TECHNOLOGIES
            </h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  onMouseEnter={() => sound.playHover()}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-mono bg-white/[0.03] text-neutral-200 border border-white/[0.08] hover:border-red-500/50 hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* AREAS OF FOCUS */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10">
            <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] text-red-400 uppercase mb-3 sm:mb-4">
              AREAS OF SPECIALIZATION
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {focusAreas.map((item, i) => (
                <div key={i} className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-red-500/30 transition-colors">
                  <h5 className="text-xs sm:text-sm font-bold text-white mb-1 font-display">
                    {item.title}
                  </h5>
                  <p className="text-[11px] sm:text-xs text-neutral-400 leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* In-Browser Resume Action */}
          <div className="mt-6 sm:mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                if (onResumeOpen) onResumeOpen();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-mono font-bold transition-all shadow-neon-red-sm"
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'FR' ? 'CONSULTER LE CV COMPLET (PDF)' : 'PREVIEW COMPLETE RESUME (PDF)'}</span>
            </button>
            <span className="text-[10px] font-mono text-neutral-500">
              Verified ISEP Paris Candidate
            </span>
          </div>
        </motion.div>

        {/* Right Column: Suspended Portrait Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative"
        >
          {/* Futuristic Hanging Wire Elements */}
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-red-500/40 to-red-500 hidden lg:block" />

          {/* Profile Card Container */}
          <div className="w-full max-w-[340px] sm:max-w-[380px] rounded-3xl cyber-glass p-5 border border-red-500/30 shadow-2xl relative group overflow-hidden">
            {/* Subtle Top Red Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-rose-500 to-red-700" />

            {/* Profile Image */}
            <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900 mb-5 relative">
              <img
                src="/satya-profile.jpg"
                alt="Budati Satya Narendra Reddy"
                className="w-full h-full object-cover object-center filter saturate-110 contrast-105 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
              
              {/* Badge Bottom Left */}
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-red-400">
                FRAME 011 // ENGINEER
              </div>
            </div>

            {/* Quick Details under portrait */}
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">LOCATION</span>
                <span className="text-white font-bold">{t.about.badgeLocation}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">EDUCATION</span>
                <span className="text-red-400 font-bold">{t.about.badgeEducation}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">BACHELOR</span>
                <span className="text-white">LPU (B.Tech CS 2023)</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-neutral-500">MOBILITY</span>
                <span className="text-emerald-400 font-bold">{t.about.badgeAvailability}</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
