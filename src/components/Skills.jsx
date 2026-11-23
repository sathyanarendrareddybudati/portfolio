import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Cloud } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function Skills() {
  const { lang, t } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState(null);

  const skillCategories = [
    {
      title: lang === 'FR' ? 'Développement Full-Stack' : 'Full-Stack Development',
      badge: 'FRONTEND & UI',
      icon: Code2,
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Next.js concepts', 'REST API Integration']
    },
    {
      title: lang === 'FR' ? 'Ingénierie Backend' : 'Backend Engineering',
      badge: 'CORE LOGIC',
      icon: Server,
      skills: ['Python', 'Django & Django REST', 'FastAPI', 'Node.js', 'Nest.js', 'Microservices Architecture']
    },
    {
      title: lang === 'FR' ? 'Bases de Données & Indexation' : 'Databases & Search',
      badge: 'STORAGE & INDEX',
      icon: Database,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Elasticsearch', 'Redis In-Memory', 'Query Optimization']
    },
    {
      title: lang === 'FR' ? 'DevOps & Systèmes Cloud' : 'DevOps & Cloud Systems',
      badge: 'INFRASTRUCTURE',
      icon: Cloud,
      skills: ['Docker Containerization', 'Kubernetes Orchestration', 'AWS (Lambda, S3, ECS)', 'CI/CD (GitHub Actions)', 'Celery Workers', 'Linux Admin']
    },
  ];

  const techStack = [
    { name: 'React', symbol: '⚛️', category: 'Frontend' },
    { name: 'JavaScript', symbol: 'JS', category: 'Language' },
    { name: 'Python', symbol: '🐍', category: 'Language' },
    { name: 'Django', symbol: 'dj', category: 'Framework' },
    { name: 'FastAPI', symbol: '⚡', category: 'Framework' },
    { name: 'Node.js', symbol: '⬢', category: 'Runtime' },
    { name: 'Nest.js', symbol: '🦁', category: 'Backend' },
    { name: 'Docker', symbol: '🐳', category: 'DevOps' },
    { name: 'Kubernetes', symbol: '☸️', category: 'DevOps' },
    { name: 'AWS Cloud', symbol: '☁️', category: 'Cloud' },
    { name: 'PostgreSQL', symbol: '🐘', category: 'Database' },
    { name: 'MySQL', symbol: '🐬', category: 'Database' },
    { name: 'MongoDB', symbol: '🍃', category: 'Database' },
    { name: 'Elasticsearch', symbol: '🔍', category: 'Search' },
    { name: 'Redis', symbol: '🔴', category: 'Cache' },
    { name: 'GitHub CI/CD', symbol: '🐙', category: 'Automation' },
  ];

  return (
    <section id="skills" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[750px] h-[320px] sm:h-[550px] bg-red-600/10 rounded-full blur-[110px] sm:blur-[170px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {t.skills.tag}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          {t.skills.title}<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
        <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto">
          {lang === 'FR'
            ? 'Stack technologique éprouvée sur des interfaces frontend, des backends distribués et des pipelines cloud conteneurisés.'
            : 'Battle-tested tech stack across frontend engineering, distributed backends, database scaling, and containerized cloud pipelines.'}
        </p>
      </div>

      {/* Skill Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative z-10 mb-14 sm:mb-20">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onMouseEnter={() => {
                sound.playHover();
                setHoveredCard(idx);
              }}
              onMouseLeave={() => setHoveredCard(null)}
              className="rounded-2xl cyber-glass p-5 sm:p-7 border border-white/[0.08] hover:border-red-500/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold font-display text-white">
                      {cat.title}
                    </h3>
                    <span className="text-[10px] font-mono text-neutral-400">
                      DOMAIN 0{idx + 1}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-red-400 border border-red-500/20">
                  {cat.badge}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] text-neutral-200 border border-white/[0.08] hover:border-red-500/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tech Stack 16-Tile Grid */}
      <div className="relative z-10">
        <div className="text-center mb-6">
          <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-400 uppercase">
            {lang === 'FR' ? 'TECHNOLOGIES MAÎTRISÉES' : 'INTERACTIVE STACK MATRIX'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-3">
          {techStack.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3, scale: 1.05 }}
              onMouseEnter={() => sound.playHover()}
              className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-red-500/50 hover:bg-red-500/10 transition-all flex flex-col items-center justify-center text-center group cursor-default"
            >
              <span className="text-xl sm:text-2xl mb-1 group-hover:scale-110 transition-transform">
                {item.symbol}
              </span>
              <span className="text-xs font-bold text-white font-display group-hover:text-red-400">
                {item.name}
              </span>
              <span className="text-[9px] font-mono text-neutral-500 mt-0.5">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
