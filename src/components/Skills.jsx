import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Server, Database, Cloud, CheckCircle, 
  Layers, ArrowUpRight, Sparkles, Terminal, Cpu, Info
} from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

const SKILLS_DATA = {
  frontend: {
    category: 'Frontend Engineering',
    categoryFr: 'Ingénierie Frontend',
    icon: Code2,
    items: [
      {
        name: 'React.js',
        icon: '⚛️',
        usedFor: 'Single-page component architectures, interactive state machines, and performant user interfaces.',
        usedForFr: 'Architectures de composants SPA, machines d\'état interactives et interfaces utilisateur réactives.',
        experience: '2+ years building enterprise e-commerce dashboards at Zippee with granular role-based UI views and real-time state telemetry.',
        experienceFr: '2+ ans de conception de dashboards e-commerce d\'entreprise chez Zippee avec vues basées sur les rôles et télémétrie en temps réel.',
        projects: ['Multi-Brand Merchant Dashboard', 'E-Commerce Integration Portal'],
        related: ['JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML/CSS']
      },
      {
        name: 'JavaScript',
        icon: 'JS',
        usedFor: 'Core language for asynchronous browser operations, event loops, and full-stack runtime scripting.',
        usedForFr: 'Langage central pour les opérations asynchrones, la boucle d\'événements et les runtimes full stack.',
        experience: 'Extensive use of ES6+, Promises, Web Audio API, async/await, and DOM lifecycle across frontends and Node.js microservices.',
        experienceFr: 'Maîtrise approfondie d\'ES6+, Promises, Web Audio API, async/await et du cycle de vie du DOM sur le web et microservices Node.js.',
        projects: ['Portfolio Platform', 'CampaignOS', 'WhatsApp Webhook Engine'],
        related: ['React.js', 'Node.js', 'TypeScript']
      },
      {
        name: 'HTML',
        icon: '🌐',
        usedFor: 'Semantic page structure, accessibility (a11y), and search engine optimization (SEO).',
        usedForFr: 'Structure sémantique du web, accessibilité (a11y) et optimisation SEO.',
        experience: 'Structured JSON-LD schemas, Google Search Console meta-tags, OpenGraph protocols, and semantic layouts.',
        experienceFr: 'Schémas structurés JSON-LD, balises Google Search Console, OpenGraph et architectures sémantiques.',
        projects: ['Careers360 Discovery App', 'Developer Identity Platform'],
        related: ['CSS', 'React.js', 'SEO']
      },
      {
        name: 'CSS',
        icon: '🎨',
        usedFor: 'Modern responsive styling, glassmorphism, responsive grids, and hardware-accelerated animations.',
        usedForFr: 'Stylisation moderne et responsive, glassmorphisme, grilles flexibles et animations CSS.',
        experience: 'Tailwind CSS utility architectures, CSS Grid/Flexbox, custom keyframe scanlines, and mobile touch optimizations.',
        experienceFr: 'Architectures utilitaires Tailwind CSS, CSS Grid/Flexbox, keyframes personnalisés et optimisations tactiles mobiles.',
        projects: ['Cyberpunk Glass UI', 'Merchant Dashboard'],
        related: ['Tailwind CSS', 'Framer Motion', 'HTML']
      }
    ]
  },
  backend: {
    category: 'Backend & Microservices',
    categoryFr: 'Backend & Microservices',
    icon: Server,
    items: [
      {
        name: 'Python',
        icon: '🐍',
        usedFor: 'Primary backend language for data pipelines, API services, distributed systems, and ML scripting.',
        usedForFr: 'Langage backend principal pour pipelines de données, services d\'API, systèmes distribués et scripts ML.',
        experience: 'Developed high-throughput REST APIs and asynchronous Celery tasks at Zippee; optimized complex backend algorithms.',
        experienceFr: 'Développement d\'APIs REST haute capacité et de tâches Celery asynchrones chez Zippee ; optimisation d\'algorithmes.',
        projects: ['Zippee Integration Platform', 'School Discovery Engine', 'Zookeeper Replica'],
        related: ['Django', 'FastAPI', 'Celery', 'PostgreSQL']
      },
      {
        name: 'Django',
        icon: 'dj',
        usedFor: 'Enterprise web framework with ORM, built-in security, role-based authorization, and migration tools.',
        usedForFr: 'Framework web d\'entreprise avec ORM, sécurité intégrée, gestion fine des rôles et migrations.',
        experience: 'Architected Django REST Framework services handling 100K+ monthly visits at Careers360 and merchant backend services at Zippee.',
        experienceFr: 'Architecture de services Django REST Framework pour 100K+ visites mensuelles chez Careers360 et backend marchand chez Zippee.',
        projects: ['School Discovery Engine', 'Zippee Merchant Portal'],
        related: ['Django REST Framework', 'Python', 'PostgreSQL', 'MySQL']
      },
      {
        name: 'FastAPI',
        icon: '⚡',
        usedFor: 'Asynchronous, high-performance API framework utilizing Python type hints and Pydantic validation.',
        usedForFr: 'Framework d\'APIs asynchrones haute performance avec typage Python et validation Pydantic.',
        experience: 'Built microservices and webhook ingestion endpoints with sub-30ms latencies and auto-generated OpenAPI specifications.',
        experienceFr: 'Conception de microservices et points de terminaison de webhooks avec latence sub-30ms et spécifications OpenAPI.',
        projects: ['Real-Time WhatsApp Pipeline', 'Ingestion Gateway'],
        related: ['Python', 'Docker', 'Redis', 'Celery']
      },
      {
        name: 'Node.js',
        icon: '⬢',
        usedFor: 'Event-driven, non-blocking I/O runtime for real-time services, webhook consumers, and lightweight proxies.',
        usedForFr: 'Runtime I/O non-bloquant et événementiel pour services temps réel, consommateurs de webhooks et proxys légers.',
        experience: 'Built asynchronous webhook receivers consuming Shopify orders and WhatsApp notification streams at scale.',
        experienceFr: 'Développement de récepteurs de webhooks asynchrones traitant les commandes Shopify et flux WhatsApp à grande échelle.',
        projects: ['Shopify Webhook Processor', 'CampaignOS'],
        related: ['NestJS', 'JavaScript', 'Redis']
      },
      {
        name: 'NestJS',
        icon: '🦁',
        usedFor: 'Progressive TypeScript/Node.js framework for scalable, testable, and maintainable enterprise microservices.',
        usedForFr: 'Framework TypeScript/Node.js progressif pour microservices d\'entreprise évolutifs et modulaires.',
        experience: 'Developed high-throughput institutional profile microservices at Careers360 serving 10K+ daily API requests with sub-100ms response times.',
        experienceFr: 'Développement de microservices de profils institutionnels chez Careers360 servant 10K+ requêtes/jour sous les 100ms.',
        projects: ['High-Throughput Institutional Microservice'],
        related: ['Node.js', 'TypeScript', 'MongoDB', 'Docker']
      }
    ]
  },
  devops: {
    category: 'DevOps & Cloud Systems',
    categoryFr: 'DevOps & Systèmes Cloud',
    icon: Cloud,
    items: [
      {
        name: 'Docker',
        icon: '🐳',
        usedFor: 'Application containerization, reproducible build environments, and microservice isolation.',
        usedForFr: 'Conteneurisation d\'applications, environnements reproductibles et isolation des microservices.',
        experience: 'Created multi-stage Dockerfiles reducing production image sizes by 60%; standardized development and production environments across teams.',
        experienceFr: 'Création de Dockerfiles multi-étapes réduisant le poids des images de 60% ; standardisation des environnements d\'équipe.',
        projects: ['Zippee Cloud Deployment', 'Containerized Microservices'],
        related: ['Kubernetes', 'AWS ECS', 'GitHub Actions']
      },
      {
        name: 'Kubernetes',
        icon: '☸️',
        usedFor: 'Container orchestration, horizontal pod autoscaling (HPA), rolling zero-downtime updates, and ingress routing.',
        usedForFr: 'Orchestration de conteneurs, autoscaling horizontal de pods, mises à jour rolling sans interruption et routage d\'ingrès.',
        experience: 'Managed Kubernetes pod manifests, health probes, and service availability, maintaining 99.9% uptime SLA in production.',
        experienceFr: 'Gestion de manifests Kubernetes, sondes de santé liveness/readiness et maintien de 99.9% de disponibilité en production.',
        projects: ['Zippee Kubernetes Cluster', 'Rolling Deployment Pipeline'],
        related: ['Docker', 'AWS', 'Linux Admin']
      },
      {
        name: 'GitHub Actions',
        icon: '🐙',
        usedFor: 'Automated CI/CD pipelines: automated linting, test suite execution, container image builds, and deployment hooks.',
        usedForFr: 'Pipelines CI/CD automatisés : linting, tests unitaires, création d\'images de conteneurs et déploiements.',
        experience: 'Authored end-to-end CI/CD workflows reducing deployment downtime by 50% and automating code review gatekeepers.',
        experienceFr: 'Conception de workflows CI/CD réduisant le temps d\'arrêt de déploiement de 50% avec vérifications automatisées.',
        projects: ['Automated Production CI/CD', 'GitHub Profile Suite'],
        related: ['Docker', 'AWS ECR', 'pytest']
      },
      {
        name: 'AWS',
        icon: '☁️',
        usedFor: 'Cloud infrastructure hosting: compute (ECS/Lambda), storage (S3), networking, and IAM security boundaries.',
        usedForFr: 'Hébergement d\'infrastructure cloud : calcul (ECS/Lambda), stockage (S3), réseaux et sécurité IAM.',
        experience: 'Configured AWS ECS containerized services, S3 static assets, Lambda serverless triggers, and ECR container registries.',
        experienceFr: 'Configuration de services conteneurisés AWS ECS, assets S3, déclencheurs serverless Lambda et registres ECR.',
        projects: ['E-Commerce Cloud Engine', 'S3 Asset Pipeline'],
        related: ['Docker', 'Kubernetes', 'Cloud Hosting']
      }
    ]
  },
  databases: {
    category: 'Databases & In-Memory Data',
    categoryFr: 'Bases de Données & Données en Mémoire',
    icon: Database,
    items: [
      {
        name: 'MySQL',
        icon: '🐬',
        usedFor: 'Relational ACID persistence, transactional records, and normalized institutional data models.',
        usedForFr: 'Persistance relationnelle ACID, enregistrements transactionnels et modélisation de données normalisée.',
        experience: 'Designed schema migrations, indexed complex join queries, and cut database query execution time by 30% at Careers360.',
        experienceFr: 'Conception de migrations de schéma, indexation de requêtes complexes et réduction du temps de requête de 30% chez Careers360.',
        projects: ['Careers360 Data Layer', 'Merchant Transaction Ledger'],
        related: ['Django ORM', 'PostgreSQL', 'Elasticsearch']
      },
      {
        name: 'MongoDB',
        icon: '🍃',
        usedFor: 'Document-oriented NoSQL storage for flexible schemas, high-throughput writes, and JSON document retrieval.',
        usedForFr: 'Stockage NoSQL orienté documents pour schémas flexibles, écritures haute cadence et récupération JSON.',
        experience: 'Implemented MongoDB document collections for 500+ institution profiles supporting 10K+ daily API requests with sub-100ms latency.',
        experienceFr: 'Implémentation de collections de documents MongoDB pour 500+ institutions traitant 10K+ requêtes quotidiennes.',
        projects: ['High-Throughput Institutional Microservice'],
        related: ['NestJS', 'Node.js', 'NoSQL']
      },
      {
        name: 'Elasticsearch',
        icon: '🔍',
        usedFor: 'Distributed full-text search, multi-field faceted filtering, and geo-radius spatial indexing.',
        usedForFr: 'Moteur de recherche distribué plein texte, filtrage à facettes et indexation géospatiale.',
        experience: 'Integrated Elasticsearch cluster indexing 500+ institutions, accelerating search query response times by 45% for 100K+ monthly visitors.',
        experienceFr: 'Intégration d\'un cluster Elasticsearch pour 500+ écoles, accélérant le temps de réponse de 45% pour 100K+ visiteurs.',
        projects: ['Location-Aware School Discovery Engine'],
        related: ['MySQL', 'Python', 'Search Architecture']
      },
      {
        name: 'Redis',
        icon: '🔴',
        usedFor: 'In-memory caching, message broker for task queues, and idempotent webhook state synchronization.',
        usedForFr: 'Mise en cache en mémoire, courtier de messages pour files de tâches et synchronisation d\'état de webhooks.',
        experience: 'Configured Redis as a Celery message broker and cache layer, preventing duplicate webhook executions and absorbing peak sales traffic.',
        experienceFr: 'Configuration de Redis comme broker Celery et couche de cache, garantissant l\'idempotence des webhooks lors des pics de trafic.',
        projects: ['Real-Time WhatsApp & Webhook Pipeline', 'Zippee Ingestion Engine'],
        related: ['Celery', 'FastAPI', 'Node.js']
      }
    ]
  }
};

export default function Skills() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [selectedTech, setSelectedTech] = useState(SKILLS_DATA.frontend.items[0]);

  const currentCategoryData = SKILLS_DATA[activeCategory];

  return (
    <section id="skills" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[750px] h-[320px] sm:h-[550px] bg-red-600/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {lang === 'FR' ? 'EXPLORATEUR TECHNOLOGIQUE' : 'TECHNICAL STACK EXPLORER'}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          TECHNICAL SKILLS<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
        <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto">
          {lang === 'FR'
            ? 'Cliquez sur n\'importe quelle technologie pour inspecter son cas d\'usage, mon expérience de production et les projets réels associés.'
            : 'Interactive architecture explorer: Select any technology to inspect what it is used for, my production experience, and relevant projects.'}
        </p>
      </div>

      {/* Category Navigation Pills */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 relative z-10 overflow-x-auto no-scrollbar py-2">
        {Object.entries(SKILLS_DATA).map(([key, data]) => {
          const Icon = data.icon;
          const isActive = activeCategory === key;

          return (
            <button
              key={key}
              onClick={() => {
                sound.playClick();
                setActiveCategory(key);
                setSelectedTech(data.items[0]);
              }}
              className={`flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all shrink-0 ${
                isActive
                  ? 'bg-red-500 text-white shadow-neon-red-sm border border-red-400'
                  : 'bg-white/[0.04] text-neutral-400 border border-white/[0.08] hover:text-white hover:border-red-500/30'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{lang === 'FR' ? data.categoryFr : data.category}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive 2-Column Explorer */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-start">
        
        {/* Left Column: Technology Selectors */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-2 px-1">
            {lang === 'FR' ? 'SÉLECTIONNEZ UNE TECHNOLOGIE' : 'SELECT A TECHNOLOGY'}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
            {currentCategoryData.items.map((tech) => {
              const isSelected = selectedTech.name === tech.name;

              return (
                <motion.div
                  key={tech.name}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => {
                    sound.playClick();
                    setSelectedTech(tech);
                  }}
                  className={`cursor-pointer p-4 rounded-xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-red-500/15 border-red-500 text-white shadow-neon-red-sm'
                      : 'bg-white/[0.02] border-white/[0.08] text-neutral-300 hover:border-red-500/40 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{tech.icon}</span>
                    <span className="text-sm font-bold font-display">{tech.name}</span>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] text-[11px] font-mono text-neutral-400 mt-4">
            <span className="text-red-400 font-bold">PRO-TIP:</span> No arbitrary percentages. Each entry is documented with verified production experience from Zippee, Careers360, and ISEP Paris.
          </div>
        </div>

        {/* Right Column: Deep-Dive Inspector Card */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTech.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl sm:rounded-3xl cyber-glass p-6 sm:p-8 border border-red-500/40 shadow-2xl relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-2xl shadow-neon-red-sm">
                    {selectedTech.icon}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                      {selectedTech.name}
                    </h3>
                    <span className="text-xs font-mono text-red-400">
                      {lang === 'FR' ? currentCategoryData.categoryFr : currentCategoryData.category}
                    </span>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>PRODUCTION READY</span>
                </div>
              </div>

              {/* What It Is Used For */}
              <div className="mb-5">
                <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase mb-1.5">
                  {lang === 'FR' ? '1. UTILITÉ & CAS D\'USAGE ARCHITECTURAL' : '1. ARCHITECTURAL PURPOSE & USAGE'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {lang === 'FR' ? selectedTech.usedForFr : selectedTech.usedFor}
                </p>
              </div>

              {/* Experience in Production */}
              <div className="mb-5 p-4 rounded-xl bg-black/50 border border-red-500/20">
                <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-red-400 uppercase mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === 'FR' ? '2. EXPÉRIENCE EN PRODUCTION' : '2. PRODUCTION EXPERIENCE'}</span>
                </h4>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-sans">
                  {lang === 'FR' ? selectedTech.experienceFr : selectedTech.experience}
                </p>
              </div>

              {/* Relevant Projects */}
              <div className="mb-5">
                <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase mb-2">
                  {lang === 'FR' ? '3. PROJETS ASSOCIÉS' : '3. ASSOCIATED PRODUCTION PROJECTS'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTech.projects.map((proj, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-red-300 border border-red-500/30"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Related Technologies */}
              <div>
                <h4 className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase mb-2">
                  {lang === 'FR' ? '4. TECHNOLOGIES CONNEXES' : '4. RELATED ECOSYSTEM STACK'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTech.related.map((rel, rIdx) => (
                    <span
                      key={rIdx}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/[0.02] text-neutral-400 border border-white/[0.06]"
                    >
                      {rel}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
