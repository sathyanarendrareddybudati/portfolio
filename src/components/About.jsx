import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Briefcase, MapPin, Award, CheckCircle, 
  Terminal, Code2, FileText, Github, Linkedin, Mail, Phone,
  Sparkles, Compass, Cpu, Zap, Server, Globe
} from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function About({ onResumeOpen }) {
  const { lang, t } = useLanguage();

  const technologies = [
    'Python', 'JavaScript', 'Django', 'FastAPI', 
    'React.js', 'Node.js', 'Nest.js', 'Docker', 
    'Kubernetes', 'AWS', 'PostgreSQL', 'Elasticsearch', 'Redis', 'Celery'
  ];

  const technicalInterests = [
    {
      title: lang === 'FR' ? 'Systèmes Distribués & Consensus' : 'Distributed Systems & Consensus',
      desc: lang === 'FR' ? 'Algorithmes de consensus, élection de leader et files d\'attente tolérantes aux pannes.' : 'Consensus mechanisms, leader election algorithms, and fault-tolerant message brokers.',
      icon: Cpu
    },
    {
      title: lang === 'FR' ? 'Pipelines Temps Réel & Webhooks' : 'Real-Time Pipelines & Webhooks',
      desc: lang === 'FR' ? 'Ingestion asynchrone, clés d\'idempotence et notifications événementielles.' : 'Asynchronous webhook ingestion, idempotency keys, and event-driven worker clusters.',
      icon: Zap
    },
    {
      title: lang === 'FR' ? 'Orchestration Cloud & Kubernetes' : 'Cloud-Native & Kubernetes Orchestration',
      desc: lang === 'FR' ? 'Déploiements continus rolling, autoscaling horizontal de pods et conteneurs légers.' : 'Rolling zero-downtime deployments, horizontal pod autoscaling, and hardened containers.',
      icon: Server
    },
    {
      title: lang === 'FR' ? 'Intégration d\'Agents IA & LLM' : 'AI Agent Tooling & LLM Integrations',
      desc: lang === 'FR' ? 'Systèmes full stack connectés aux APIs de modèles avec prompt grounding et latence maîtrisée.' : 'Full stack agentic workflows connected to LLM APIs with strict grounding and low latency.',
      icon: Sparkles
    }
  ];

  const experienceStats = [
    { label: lang === 'FR' ? 'Expérience Pro' : 'Production Exp', value: '2+ YRS' },
    { label: lang === 'FR' ? 'Marques Intégrées' : 'Brand Integrations', value: '10+' },
    { label: lang === 'FR' ? 'Disponibilité SLA' : 'Service SLA', value: '99.9%' },
    { label: lang === 'FR' ? 'APIs Conçues' : 'REST APIs Built', value: '15+' },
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
          {lang === 'FR' ? 'IDENTITÉ & PARCOURS DÉVELOPPEUR' : 'DEVELOPER IDENTITY & DOSSIER'}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          ABOUT ME<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
        
        {/* Left Column: Comprehensive Developer Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 rounded-2xl sm:rounded-3xl cyber-glass p-5 sm:p-10 border border-white/[0.08] hover:border-red-500/30 transition-all"
        >
          {/* Bio paragraph */}
          <div className="space-y-3.5 sm:space-y-4 text-slate-300 text-xs sm:text-base leading-relaxed">
            <p className="text-white font-medium text-sm sm:text-lg">
              {t.about.lead}
            </p>
            <p>
              {t.about.p1}
            </p>
            <p className="text-neutral-400">
              {t.about.p2}
            </p>
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 font-mono text-xs sm:text-sm">
              <span className="text-white font-bold">&gt; {lang === 'FR' ? 'Statut Actuel :' : 'Current Status:'}</span> {t.about.p3}
            </div>
          </div>

          {/* Experience Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6 sm:my-8 pt-5 border-t border-white/10">
            {experienceStats.map((st, sIdx) => (
              <div key={sIdx} className="p-3 rounded-xl bg-black/40 border border-white/10 text-center">
                <div className="text-lg sm:text-2xl font-black font-mono text-white text-glow-red">
                  {st.value}
                </div>
                <div className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                  {st.label}
                </div>
              </div>
            ))}
          </div>

          {/* Current Technical Interests */}
          <div className="pt-5 border-t border-white/10">
            <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] text-red-400 uppercase mb-3 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'FR' ? 'CENTRES D\'INTÉRÊT TECHNIQUES ACTUELS' : 'CURRENT TECHNICAL INTERESTS'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {technicalInterests.map((interest, idx) => {
                const Icon = interest.icon;
                return (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-red-500/30 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <h5 className="text-xs font-bold text-white font-display">
                        {interest.title}
                      </h5>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-normal font-sans">
                      {interest.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Technologies Badges */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10">
            <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] text-neutral-400 uppercase mb-3">
              PRIMARY TECH STACK
            </h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  onMouseEnter={() => sound.playHover()}
                  className="px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono bg-white/[0.03] text-neutral-200 border border-white/[0.08] hover:border-red-500/50 hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 sm:mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                if (onResumeOpen) onResumeOpen();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500 text-red-200 hover:text-white border border-red-500/40 text-xs font-mono font-bold transition-all shadow-neon-red-sm"
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'FR' ? 'CONSULTER LE CV COMPLET (PDF)' : 'PREVIEW COMPLETE CV (PDF)'}</span>
            </button>

            <a
              href="#contact"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-red-400 transition-colors"
            >
              <span>{lang === 'FR' ? 'Démarrer une conversation' : 'Initiate direct contact'}</span>
              <span>&rarr;</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Suspended Portrait Card with Socials & Education */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative"
        >
          {/* Futuristic Hanging Wire Elements */}
          <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-red-500/40 to-red-500 hidden lg:block" />

          {/* Profile Card Container */}
          <div className="w-full max-w-[340px] sm:max-w-[380px] rounded-3xl cyber-glass p-5 border border-red-500/30 shadow-2xl relative group overflow-hidden">
            {/* Top Red Accent */}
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
                PARIS // DEVELOPER IDENTITY
              </div>
            </div>

            {/* Quick Details under portrait */}
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">LOCATION</span>
                <span className="text-white font-bold">{t.about.badgeLocation}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">MASTER'S</span>
                <span className="text-red-400 font-bold">{t.about.badgeEducation}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">BACHELOR</span>
                <span className="text-white">LPU (B.Tech CS 2023)</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                <span className="text-neutral-500">MOBILITY</span>
                <span className="text-emerald-400 font-bold">{t.about.badgeAvailability}</span>
              </div>
            </div>

            {/* Direct Social / Contact Links */}
            <div className="grid grid-cols-4 gap-2 mt-4 pt-3 border-t border-white/[0.08]">
              <a
                href="https://github.com/sathyanarendrareddybudati"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/satyanarendra-reddy-b505aa192/"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="mailto:satyareddy0608@gmail.com"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
                title="Email Satya"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="tel:+33759054637"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
                title="Call Satya"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
