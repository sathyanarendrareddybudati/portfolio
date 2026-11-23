import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, ArrowRight, Code, Database, Cloud, Zap, Globe } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { lang, t } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState(0);

  const services = [
    {
      id: '01',
      title: lang === 'FR' ? 'Applications Web Full-Stack' : 'Full-Stack Web Applications',
      tag: lang === 'FR' ? 'POPULAIRE' : 'POPULAR',
      icon: Code,
      rate: lang === 'FR' ? 'À partir de 1 500 €' : 'Starting at €1,500',
      timeline: lang === 'FR' ? '2 à 4 semaines' : '2–4 Weeks',
      summary: lang === 'FR'
        ? 'Applications web de production clés en main : frontend React réactif, backend Django/Node évolutif et architecture soignée.'
        : 'End-to-end production web applications with React frontend, scalable Django/Node backend, and responsive UI.',
      deliverables: lang === 'FR' ? [
        'Interface réactive et interactive React / Tailwind',
        'Backend d\'APIs RESTful sécurisées (Django/FastAPI/Node)',
        'Architecture et modélisation de base de données (PostgreSQL/MySQL)',
        'Authentification, gestion des rôles (RBAC) et sessions JWT',
        'Conteneurisation Docker prête pour le déploiement cloud'
      ] : [
        'Interactive React / Next.js responsive UI',
        'Secure RESTful or GraphQL API backend (Django/FastAPI/Node)',
        'Database architecture & schema migration (PostgreSQL/MySQL)',
        'Authentication, RBAC, and session management',
        'Docker containerization ready for cloud deployment'
      ]
    },
    {
      id: '02',
      title: lang === 'FR' ? 'DevOps Cloud & Pipelines CI/CD' : 'Cloud DevOps & CI/CD Pipelines',
      tag: 'CORE',
      icon: Cloud,
      rate: lang === 'FR' ? 'À partir de 1 200 €' : 'Starting at €1,200',
      timeline: lang === 'FR' ? '1 à 2 semaines' : '1–2 Weeks',
      summary: lang === 'FR'
        ? 'Infrastructure as Code, conteneurisation Docker, orchestration Kubernetes et pipelines GitHub Actions sans interruption de service.'
        : 'Infrastructure as Code, Dockerization, Kubernetes orchestration, and automated zero-downtime GitHub Actions pipelines.',
      deliverables: lang === 'FR' ? [
        'Conteneurisation de plateformes multi-services avec Docker & Compose',
        'Orchestration de pods Kubernetes, déploiements et configuration d\'ingrès',
        'Configuration d\'infrastructure AWS (ECS, S3, Lambda, RDS, sécurité IAM)',
        'Pipelines de tests, linting et déploiement automatisés GitHub Actions',
        'Surveillance de la disponibilité et contrats SLA 99.9%'
      ] : [
        'Containerization of multi-service platforms with Docker & Compose',
        'Kubernetes pod orchestration, deployments, and ingress configuration',
        'AWS infrastructure setup (ECS, S3, Lambda, RDS, IAM security)',
        'GitHub Actions automated testing, linting, and deploy workflows',
        'SSL, domain routing, and 99.9% uptime SLA monitoring'
      ]
    },
    {
      id: '03',
      title: lang === 'FR' ? 'APIs Backend & Optimisation Base de Données' : 'Backend APIs & High-Speed Databases',
      tag: 'BACKEND',
      icon: Database,
      rate: lang === 'FR' ? 'À partir de 1 000 €' : 'Starting at €1,000',
      timeline: lang === 'FR' ? '1 à 3 semaines' : '1–3 Weeks',
      summary: lang === 'FR'
        ? 'Microservices à latence sub-100ms, indexation Elasticsearch, mise en cache Redis et accélération des requêtes SQL.'
        : 'Microservices with sub-100ms response times, Elasticsearch indexing, Redis caching, and database query optimization.',
      deliverables: lang === 'FR' ? [
        'Architecture de microservices haute capacité avec FastAPI, Django REST ou NestJS',
        'Indexation et recherche plein texte géospatiale avec Elasticsearch',
        'Couches de cache Redis en mémoire réduisant la charge de la base de données',
        'Indexation avancée MySQL/PostgreSQL et audit des requêtes lentes',
        'Documentation d\'API interactive OpenAPI / Swagger'
      ] : [
        'High-capacity microservices with FastAPI, Django REST, or NestJS',
        'Elasticsearch cluster indexing and full-text faceted queries',
        'Redis in-memory caching layers reducing database load',
        'MySQL & PostgreSQL index tuning and slow-query remediation',
        'Comprehensive OpenAPI / Swagger specification documentation'
      ]
    },
    {
      id: '04',
      title: lang === 'FR' ? 'Intégrations E-Commerce & Automatisation Webhooks' : 'E-Commerce Integrations & Webhooks',
      tag: 'AUTOMATION',
      icon: Zap,
      rate: lang === 'FR' ? 'À partir de 900 €' : 'Starting at €900',
      timeline: lang === 'FR' ? '1 à 2 semaines' : '1–2 Weeks',
      summary: lang === 'FR'
        ? 'Synchronisation automatisée Shopify, WMS et transporteurs avec des pipelines webhooks ultra-résilients.'
        : 'Automated Shopify, WMS, and TMS synchronization with resilient asynchronous webhook ingestion.',
      deliverables: lang === 'FR' ? [
        'Intégration d\'APIs Shopify (commandes, inventaires, catalogues)',
        'Consommateurs de webhooks asynchrones avec Redis et files Celery',
        'Mécanismes de clés d\'idempotence et reprises sur erreur garanties',
        'Intégration de l\'API WhatsApp Business pour notifications clients en direct',
        'Capture de paiements et réconciliation financière automatisée'
      ] : [
        'Shopify Admin API integration for real-time inventory and catalog sync',
        'Asynchronous webhook consumers using Redis and Celery task queues',
        'Idempotent ingestion guarantees with exponential backoff retries',
        'WhatsApp Business API integration for live customer order tracking',
        'Automated COD capture pipelines and transaction reconciliation'
      ]
    }
  ];

  return (
    <section id="services" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[320px] sm:h-[450px] bg-red-600/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {t.services.tag}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          {t.services.title}<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
        <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto">
          {lang === 'FR'
            ? 'Services d\'ingénierie logicielle pour startups, scale-ups et entreprises à la recherche d\'applications performantes et fiables.'
            : 'Production engineering offerings for teams needing high-performance web applications, resilient backend microservices, and automated cloud pipelines.'}
        </p>
      </div>

      {/* Accordion List */}
      <div className="max-w-4xl mx-auto space-y-4 relative z-10">
        {services.map((service, idx) => {
          const Icon = service.icon;
          const isExpanded = expandedIndex === idx;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-2xl cyber-glass border border-white/[0.08] hover:border-red-500/40 transition-all overflow-hidden"
            >
              {/* Accordion Header */}
              <button
                onClick={() => {
                  sound.playClick();
                  setExpandedIndex(isExpanded ? -1 : idx);
                }}
                className="w-full p-4 sm:p-6 flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-neutral-500 font-bold">
                        {service.id}
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold font-display text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden sm:block text-right font-mono">
                    <div className="text-xs font-bold text-white">{service.rate}</div>
                    <div className="text-[10px] text-neutral-400">{service.timeline}</div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-red-400 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Accordion Expanded Body */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden border-t border-white/[0.06] bg-black/40 px-4 sm:px-6 py-4 sm:py-5"
                  >
                    <p className="text-xs sm:text-sm text-neutral-300 mb-4 leading-relaxed">
                      {service.summary}
                    </p>

                    <div className="space-y-2 mb-5">
                      <h4 className="text-[10px] sm:text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
                        {lang === 'FR' ? 'LIVRABLES CLÉS' : 'KEY DELIVERABLES'}
                      </h4>
                      {service.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                      <span className="text-xs font-mono text-neutral-400 sm:hidden">
                        {service.rate} • {service.timeline}
                      </span>
                      <a
                        href="#contact"
                        onClick={() => sound.playClick()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold btn-cyber-primary"
                      >
                        <span>{lang === 'FR' ? 'DISCUTER DU PROJET' : 'REQUEST SERVICE'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
