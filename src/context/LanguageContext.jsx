import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  EN: {
    nav: {
      home: 'HOME',
      about: 'ABOUT ME',
      experience: 'EXPERIENCE',
      skills: 'SKILLS',
      projects: 'PROJECTS',
      github: 'GITHUB',
      education: 'EDUCATION',
      services: 'SERVICES',
      contact: 'CONTACT',
      resume: 'RESUME',
    },
    hero: {
      statusBadge: 'ISEP PARIS • OPEN FOR ALTERNANCE / STAGE / CDI',
      roles: [
        'FULL-STACK DEVELOPER',
        'BACKEND ARCHITECT',
        'DEVOPS & CLOUD ENGINEER',
        'AI-INTEGRATED DEVELOPER',
      ],
      tagline: 'Engineering high-performance web applications with React, Django, FastAPI & Node.js. Master of Science in Computer Science candidate at',
      taglineSchool: 'ISEP Paris',
      taglineCloud: 'orchestrating resilient cloud infrastructure on AWS, Docker & Kubernetes.',
      ctaWork: 'EXPLORE MY WORK',
      ctaContact: 'GET IN TOUCH',
      ctaResume: 'VIEW RESUME',
      stats: [
        { value: '2+', label: 'YEARS PROFESSIONAL EXP', sub: 'Production Engineering' },
        { value: '10+', label: 'ACTIVE BRAND INTEGRATIONS', sub: 'Shopify, Easyecomm & Loginext' },
        { value: '99.9%', label: 'SERVICE AVAILABILITY', sub: 'Docker & Kubernetes CI/CD' },
        { value: '100K+', label: 'MONTHLY PLATFORM VISITS', sub: 'High-Throughput APIs' },
      ],
      location: 'Ivry-sur-Seine (Paris Area), France',
    },
    about: {
      tag: 'ARCHITECTURAL DOSSIER',
      title: 'ABOUT ME',
      lead: 'Master of Science candidate at ISEP Paris and Full Stack Engineer with 2+ years of production experience in high-throughput e-commerce integrations and distributed systems.',
      p1: 'I specialize in bridging scalable backend microservices (Django, FastAPI, Node.js) with reactive web frontends and automated DevOps deployment pipelines.',
      p2: 'At Zippee, I spearheaded Shopify and WMS/TMS integrations for 10+ enterprise brands, processing thousands of daily transactions and cutting order turnaround by 35%. At Careers360, I optimized Elasticsearch clusters to serve 100K+ monthly visitors.',
      p3: 'Currently based in Greater Paris, actively seeking an Alternance, Stage de fin d\'études, or CDI starting in 2025/2026.',
      badgeLocation: 'Paris, France',
      badgeEducation: 'ISEP Paris (MSc CS)',
      badgeAvailability: 'Immediate Mobility',
    },
    projects: {
      tag: 'SELECTED WORKS',
      title: 'FEATURED PROJECTS',
      filterAll: 'ALL',
      filterFullStack: 'FULL-STACK',
      filterDevOps: 'DEVOPS & CLOUD',
      filterBackend: 'BACKEND & APIS',
      viewCaseStudy: 'CASE STUDY & ARCHITECTURE',
      viewCode: 'SOURCE CODE',
      closeModal: 'CLOSE CASE STUDY',
      archDiagramTitle: 'SYSTEM ARCHITECTURE FLOW',
    },
    experience: {
      tag: 'CAREER & CREDENTIALS',
      title: 'EXPERIENCE',
      tabWork: 'WORK EXP',
      tabEducation: 'EDUCATION',
    },
    services: {
      tag: 'SOLUTIONS & CAPABILITIES',
      title: 'SERVICES',
    },
    skills: {
      tag: 'TECHNICAL ARSENAL',
      title: 'CORE SKILLS',
    },
    console: {
      tag: 'INTERACTIVE CLI',
      title: 'DEVOPS TERMINAL',
      subtitle: 'Type a command or tap a quick chip below.',
    },
    contact: {
      tag: 'CONNECT & INITIATE',
      title: 'GET IN TOUCH',
      subtitle: 'Ready to build scalable web applications, real-time pipelines, or cloud infrastructure. Let\'s discuss your engineering challenges.',
      directEmail: 'DIRECT EMAIL',
      callText: 'PHONE / WHATSAPP',
      locText: 'LOCATION',
      nameLabel: 'YOUR NAME',
      emailLabel: 'YOUR EMAIL',
      messageLabel: 'MESSAGE / INQUIRY',
      submitBtn: 'TRANSMIT MESSAGE',
      sendingBtn: 'TRANSMITTING...',
      sentSuccess: 'MESSAGE DISPATCHED SUCCESSFULLY!',
      copyTooltip: 'Copy email address',
    },
  },
  FR: {
    nav: {
      home: 'ACCUEIL',
      about: 'À PROPOS',
      experience: 'PARCOURS',
      skills: 'COMPÉTENCES',
      projects: 'PROJETS',
      github: 'GITHUB',
      education: 'FORMATION',
      services: 'SERVICES',
      contact: 'CONTACT',
      resume: 'CV (PDF)',
    },
    hero: {
      statusBadge: 'ISEP PARIS • DISPONIBLE EN ALTERNANCE / STAGE / CDI',
      roles: [
        'DÉVELOPPEUR FULL-STACK',
        'ARCHITECTE BACKEND',
        'INGÉNIEUR DEVOPS & CLOUD',
        'DÉVELOPPEUR INTÉGRATION IA',
      ],
      tagline: 'Conception d\'applications web haute performance avec React, Django, FastAPI & Node.js. Étudiant en Master of Science en Informatique à',
      taglineSchool: 'l\'ISEP Paris',
      taglineCloud: 'orchestration d\'infrastructures cloud résilientes sur AWS, Docker & Kubernetes.',
      ctaWork: 'DÉCOUVRIR MES PROJETS',
      ctaContact: 'ME CONTACTER',
      ctaResume: 'CONSULTER LE CV',
      stats: [
        { value: '2+', label: 'ANNÉES D\'EXPÉRIENCE PRO', sub: 'Production & Systèmes' },
        { value: '10+', label: 'INTÉGRATIONS DE MARQUES', sub: 'Shopify, Easyecomm & Loginext' },
        { value: '99.9%', label: 'DISPONIBILITÉ SYSTÈME', sub: 'CI/CD Docker & Kubernetes' },
        { value: '100K+', label: 'VISITES MENSUELLES', sub: 'APIs Haute Capacité' },
      ],
      location: 'Ivry-sur-Seine (Région Parisienne), France',
    },
    about: {
      tag: 'DOSSIER ARCHITECTURAL',
      title: 'À PROPOS DE MOI',
      lead: 'Étudiant en Master of Science à l\'ISEP Paris et Ingénieur Full Stack fort de 2+ ans d\'expérience sur des architectures e-commerce et microservices distribuées.',
      p1: 'Je maîtrise la conception de microservices backend robustes (Django, FastAPI, Node.js) connectés à des interfaces web réactives et des pipelines de déploiement CI/CD automatisés.',
      p2: 'Chez Zippee, j\'ai piloté les intégrations Shopify, WMS et TMS pour plus de 10 marques majeures, réduisant les délais de traitement des commandes de 35%. Chez Careers360, j\'ai optimisé l\'infrastructure Elasticsearch pour 100K+ visiteurs mensuels.',
      p3: 'Actuellement en région parisienne (Ivry-sur-Seine), disponible pour une Alternance, un Stage de fin d\'études ou un contrat CDI.',
      badgeLocation: 'Paris, France',
      badgeEducation: 'ISEP Paris (MSc CS)',
      badgeAvailability: 'Mobilité Immédiate',
    },
    projects: {
      tag: 'RÉALISATIONS TECHNIQUES',
      title: 'PROJETS PHARES',
      filterAll: 'TOUS',
      filterFullStack: 'FULL-STACK',
      filterDevOps: 'DEVOPS & CLOUD',
      filterBackend: 'BACKEND & APIS',
      viewCaseStudy: 'ÉTUDE DE CAS & ARCHITECTURE',
      viewCode: 'CODE SOURCE',
      closeModal: 'FERMER L\'ÉTUDE',
      archDiagramTitle: 'FLUX D\'ARCHITECTURE SYSTÈME',
    },
    experience: {
      tag: 'PARCOURS & DIPLÔMES',
      title: 'EXPÉRIENCE',
      tabWork: 'EXPÉRIENCE PRO',
      tabEducation: 'FORMATION',
    },
    services: {
      tag: 'OFFRES & EXPERTISES',
      title: 'SERVICES',
    },
    skills: {
      tag: 'ARSENAL TECHNIQUE',
      title: 'COMPÉTENCES CLÉS',
    },
    console: {
      tag: 'TERMINAL INTERACTIF',
      title: 'CONSOLE DEVOPS',
      subtitle: 'Tapez une commande ou cliquez sur un raccourci ci-dessous.',
    },
    contact: {
      tag: 'ÉCHANGE & OPPORTUNITÉS',
      title: 'ME CONTACTER',
      subtitle: 'Disponible pour concevoir des applications web résilientes, des pipelines temps réel et des architectures cloud. Discutons de vos besoins techniques.',
      directEmail: 'EMAIL DIRECT',
      callText: 'TÉLÉPHONE / WHATSAPP',
      locText: 'LOCALISATION',
      nameLabel: 'VOTRE NOM',
      emailLabel: 'VOTRE EMAIL',
      messageLabel: 'VOTRE MESSAGE',
      submitBtn: 'ENVOYER LE MESSAGE',
      sendingBtn: 'TRANSMISSION...',
      sentSuccess: 'MESSAGE ENVOYÉ AVEC SUCCÈS !',
      copyTooltip: 'Copier l\'adresse email',
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('portfolio_lang') || 'EN';
    } catch {
      return 'EN';
    }
  });

  const toggleLanguage = () => {
    const nextLang = lang === 'EN' ? 'FR' : 'EN';
    setLang(nextLang);
    try {
      localStorage.setItem('portfolio_lang', nextLang);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
