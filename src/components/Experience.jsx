import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function Experience() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('WORK');

  const workExperience = [
    {
      role: lang === 'FR' ? 'Développeur Full Stack & Ingénieur DevOps' : 'Full Stack Developer & DevOps Engineer',
      company: 'Zippee',
      location: 'India / Remote',
      period: 'Jul 2023 – Jul 2025',
      type: lang === 'FR' ? 'Temps Plein (CDI)' : 'Full-time',
      bullets: lang === 'FR' ? [
        'Conception et déploiement d\'intégrations e-commerce haute performance avec React, Django et Node.js, connectant Easyecomm et Loginext avec Shopify ; réduction du délai de traitement des commandes de 35% sur 10+ marques.',
        'Mise en place de pipelines de webhooks temps réel pour les notifications de commande WhatsApp, améliorant l\'engagement client de 60% ; capture automatisée des flux de paiement à la livraison (COD) pour 5+ marques.',
        'Développement de 15+ APIs RESTful pour l\'extraction des commandes par marque, l\'automatisation financière et un portail d\'administration multi-marques avec contrôle d\'accès (RBAC) utilisé par 20+ collaborateurs.',
        'Gestion des pipelines CI/CD et conteneurisation des services avec Docker et Kubernetes, réduisant les temps d\'arrêt de 50% avec 99.9% de disponibilité garantie.'
      ] : [
        'Architected high-performance e-commerce integrations using React, Django, and Node.js, connecting Easyecomm and Loginext with Shopify; reduced order processing time by 35% and supported 10+ active brand integrations.',
        'Engineered real-time webhook pipelines for WhatsApp order notifications, improving customer communication response rate by 60%; configured COD capture webhooks ensuring accurate payouts for 5+ brands.',
        'Developed 15+ RESTful APIs for brand-specific order retrieval, automated transaction creation, and a multi-brand dashboard with role-based data authorization used by 20+ team members.',
        'Managed CI/CD pipelines and containerized services using Docker and Kubernetes, reducing deployment downtime by 50% and ensuring 99.9% service availability.'
      ],
      stack: ['React', 'Django', 'Node.js', 'FastAPI', 'Docker', 'Kubernetes', 'AWS', 'Redis', 'Webhooks']
    },
    {
      role: lang === 'FR' ? 'Développeur Backend (Stage)' : 'Backend Developer (Internship)',
      company: 'Careers360',
      location: 'India',
      period: 'Dec 2022 – Jun 2023',
      type: lang === 'FR' ? 'Stage' : 'Internship',
      bullets: lang === 'FR' ? [
        'Conception et déploiement de microservices backend avec Django, FastAPI et Node.js, optimisant les requêtes SQL de 30% pour soutenir une plateforme accueillant 100K+ visiteurs mensuels.',
        'Participation active aux sprints agiles de 2 semaines, revue de code systématique et amélioration continue réduisant le backlog de bugs de 25% en 6 mois.',
        'Moteur géospatial de découverte d\'écoles avec filtres avancés (500+ établissements) sous Django REST, MySQL et Elasticsearch : réduction du temps de réponse de recherche de 45%.',
        'Microservice haute performance exposant les fiches d\'institutions avec Nest.js et MongoDB : latence sub-100ms pour 10K+ requêtes API quotidiennes.'
      ] : [
        'Designed and deployed scalable backend services using Django, FastAPI, and Node.js, optimizing query performance by 30% to support platforms receiving 100K+ monthly visits.',
        'Participated in 2-week agile sprints, leading code reviews and delivering continuous improvement initiatives that reduced the bug backlog by 25% over 6 months.',
        'Location-aware school discovery app with advanced filters supporting 500+ school records; stack: Django REST Framework, MySQL, Elasticsearch reduced search response time by 45%.',
        'RESTful microservice exposing detailed school profiles for 500+ institutions with sub-100ms response times, handling 10K+ daily API requests; stack: Nest.js, MongoDB.'
      ],
      stack: ['Django REST', 'FastAPI', 'Nest.js', 'MySQL', 'MongoDB', 'Elasticsearch', 'Python']
    }
  ];

  const education = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'ISEP Paris (Grande École d\'ingénieurs)',
      location: 'Paris, France',
      period: 'Sep 2025 – 2027',
      status: lang === 'FR' ? 'En cours' : 'In Progress',
      details: lang === 'FR'
        ? 'Spécialisation en architectures cloud avancées, systèmes distribués, microservices et intégrations d\'IA dans l\'écosystème technologique européen.'
        : 'Focusing on distributed systems, advanced cloud architectures, microservices, and AI integrations in European engineering environments.'
    },
    {
      degree: 'B.Tech in Computer Science',
      institution: 'Lovely Professional University',
      location: 'Jalandhar, India',
      period: '2019 – 2023',
      status: lang === 'FR' ? 'Diplômé' : 'Completed',
      details: lang === 'FR'
        ? 'Formation approfondie en algorithmique, structures de données, génie logiciel, bases de données et développement web full stack.'
        : 'Comprehensive computer science foundation covering algorithms, data structures, software engineering, databases, and full stack web development.'
    }
  ];

  const certifications = [
    { title: 'OOP with Python', issuer: 'Ebox', year: 'Verified' },
    { title: 'Python for Machine Learning', issuer: 'Great Learning', year: 'Verified' },
    { title: 'Basics of Machine Learning', issuer: 'Great Learning', year: 'Verified' }
  ];

  return (
    <section id="experience" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 sm:left-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-red-800/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {t.experience.tag}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          {t.experience.title}<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('WORK');
            }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-wider transition-all ${
              activeTab === 'WORK'
                ? 'bg-red-500 text-white shadow-neon-red-sm border border-red-400'
                : 'bg-white/[0.04] text-neutral-400 border border-white/[0.08] active:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{t.experience.tabWork}</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('EDUCATION');
            }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-wider transition-all ${
              activeTab === 'EDUCATION'
                ? 'bg-red-500 text-white shadow-neon-red-sm border border-red-400'
                : 'bg-white/[0.04] text-neutral-400 border border-white/[0.08] active:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t.experience.tabEducation}</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto relative z-10">
        {activeTab === 'WORK' ? (
          <div className="space-y-6 sm:space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-red-500 before:via-red-500/30 before:to-transparent">
            {workExperience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-12"
              >
                {/* Timeline node */}
                <div className="absolute left-1.5 sm:left-3.5 top-2 w-3.5 h-3.5 rounded-full bg-black border-2 border-red-500 shadow-neon-red-sm" />

                <div className="rounded-2xl cyber-glass p-5 sm:p-7 border border-white/[0.08] hover:border-red-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                        {exp.role}
                      </h3>
                      <div className="text-xs sm:text-sm font-mono font-bold text-red-400">
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[10px] font-mono text-neutral-300 border border-white/[0.08]">
                        {exp.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 text-[10px] font-mono text-red-400 border border-red-500/20">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {exp.stack.map((tech, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] text-neutral-400 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-red-500 before:via-red-500/30 before:to-transparent">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-12"
              >
                <div className="absolute left-1.5 sm:left-3.5 top-2 w-3.5 h-3.5 rounded-full bg-black border-2 border-red-500 shadow-neon-red-sm" />

                <div className="rounded-2xl cyber-glass p-5 sm:p-7 border border-white/[0.08] hover:border-red-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                        {edu.degree}
                      </h3>
                      <div className="text-xs sm:text-sm font-mono font-bold text-red-400">
                        {edu.institution}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[10px] font-mono text-neutral-300 border border-white/[0.08]">
                        {edu.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-[10px] font-mono text-emerald-400 border border-emerald-500/20">
                        {edu.status}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {edu.details}
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Certifications Block */}
            <div className="pt-6 sm:pt-8 pl-8 sm:pl-12">
              <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider mb-4">
                {lang === 'FR' ? 'CERTIFICATIONS VÉRIFIÉES' : 'VERIFIED CREDENTIALS'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {certifications.map((cert, cIdx) => (
                  <div key={cIdx} className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-red-500/30 transition-colors">
                    <div className="text-xs font-bold text-white font-display mb-1">{cert.title}</div>
                    <div className="text-[10px] font-mono text-red-400 flex items-center justify-between">
                      <span>{cert.issuer}</span>
                      <span className="text-emerald-400">✓ {cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
