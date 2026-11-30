import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, Plus, Search, Filter, Trash2, Edit3, ExternalLink, 
  CheckCircle2, Clock, X, Lock, Key, ShieldCheck, ArrowLeft, 
  Download, Upload, RefreshCw, Calendar, MapPin, DollarSign, 
  User, FileText, ChevronRight, AlertCircle, Award, Sparkles, Building,
  Copy, Check, Zap, ArrowRight, Send, CheckCheck
} from 'lucide-react';
import { sound } from '../utils/sound';

const STORAGE_KEY = 'satya_job_tracker_applications_v5';
const PIN_KEY = 'satya_tracker_auth_pin_v1';
const DEFAULT_PIN = '0608'; // Default PIN (from satyareddy0608@gmail.com)

const INITIAL_FRANCE_APPLICATIONS = [
  {
    "id": "app-stage-01",
    "company": "Better World",
    "role": "Stage - Développeur Full Stack (Conversion CDI)",
    "contract": "Stage",
    "location": "Paris (2e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,500 – €1,700 / month",
    "url": "https://www.welcometothejungle.com/fr/companies/better-world",
    "contact": "Welcome to the Jungle • CTO & Tech Team",
    "notes": "Exact match: Python, React, Node.js, MongoDB, Redis, and Elasticsearch. High probability conversion into CDI."
  },
  {
    "id": "app-stage-02",
    "company": "Theodo",
    "role": "Software Engineer Fullstack Intern (Stage Fin d’Études)",
    "contract": "Stage",
    "location": "Paris (17e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 – €1,800 / month",
    "url": "https://www.theodo.com/fr/carrieres",
    "contact": "Welcome to the Jungle • Campus Recruiter",
    "notes": "Premier French agile tech consultancy (M33 ecosystem). Fast development cycles, React, Python/Node, and AWS serverless."
  },
  {
    "id": "app-stage-03",
    "company": "Datadog",
    "role": "Cloud Platform & DevOps Intern (Stage Fin d’Études)",
    "contract": "Stage",
    "location": "Paris (9e), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,800 / month",
    "url": "https://www.datadoghq.com/careers",
    "contact": "Datadog Paris Engineering Hub • Campus Direct",
    "notes": "Docker multi-stage builds, Kubernetes pod orchestration and automated CI/CD deployment pipelines."
  },
  {
    "id": "app-stage-04",
    "company": "Back Market",
    "role": "Intern Software Engineer - Full Stack (Python / React)",
    "contract": "Stage",
    "location": "Paris / Bordeaux • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://about.backmarket.com/careers/",
    "contact": "Welcome to the Jungle • Campus Team",
    "notes": "Leading circular e-commerce unicorn. Multi-brand inventory synchronization, REST APIs, and e-commerce integrations."
  },
  {
    "id": "app-stage-05",
    "company": "Meritis",
    "role": "Stage - Développeur Python Backend (API & Cloud)",
    "contract": "Stage",
    "location": "Paris (8e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,500 – €1,650 / month",
    "url": "https://www.welcometothejungle.com/fr/companies/meritis",
    "contact": "Welcome to the Jungle • Tech Hiring",
    "notes": "Design and implementation of backend calculation and API monitoring services in Python with asynchronous queues."
  },
  {
    "id": "app-stage-06",
    "company": "Natixis",
    "role": "Stage 6 mois - Développeur Python Backend & Automation",
    "contract": "Stage",
    "location": "Paris (13e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://www.natixis.com/natixis/jcms/rpaz5_5398/fr/carrieres",
    "contact": "Welcome to the Jungle • Valuation IT Group",
    "notes": "Prototyping automated Python analytical tools and REST APIs for transaction processing."
  },
  {
    "id": "app-stage-07",
    "company": "Napta",
    "role": "Stage - Développeur Python & Data Engineering (6 mois)",
    "contract": "Stage",
    "location": "Paris (9e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,400 – €1,600 / month",
    "url": "https://www.napta.io/carrieres",
    "contact": "Welcome to the Jungle • Tech Team",
    "notes": "Fast-growing resource management SaaS. Asynchronous Python backends, FastAPI endpoints, and data processing."
  },
  {
    "id": "app-stage-08",
    "company": "BlaBlaCar",
    "role": "Intern Backend Software Engineer (Python / Microservices)",
    "contract": "Stage",
    "location": "Paris (9e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month",
    "url": "https://www.blablacar.com/careers",
    "contact": "Welcome to the Jungle • Campus Relations",
    "notes": "High-throughput mobility platform. Sub-100ms API response optimization and microservices communication."
  },
  {
    "id": "app-stage-09",
    "company": "Capgemini Engineering",
    "role": "Software Engineer Intern - Cloud & Microservices (Python/AWS)",
    "contract": "Stage",
    "location": "Issy-les-Moulineaux / Paris, France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://www.capgemini.com/fr-fr/carrieres/",
    "contact": "JobTeaser • Official ISEP Partnership",
    "notes": "Official ISEP partner company. Fast-track end-of-studies internship converting directly into a full CDI."
  },
  {
    "id": "app-stage-10",
    "company": "Decathlon Technology",
    "role": "Intern Cloud Platform & Backend Engineer (Docker / AWS)",
    "contract": "Stage",
    "location": "Lille / Paris • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,500 / month",
    "url": "https://recrutement.decathlon.fr/technology",
    "contact": "JobTeaser • Tech Campus Team",
    "notes": "Decathlon global engineering. Containerized microservices (Docker, Kubernetes) and AWS serverless computing."
  },
  {
    "id": "app-stage-11",
    "company": "Wavestone",
    "role": "Consultant Stagiaire Cloud & Architecture Logicielle (Python)",
    "contract": "Stage",
    "location": "Paris (La Défense), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://www.wavestone.com/fr/carrieres",
    "contact": "JobTeaser • ISEP Campus Relations",
    "notes": "Top European transformation consulting firm. Cloud infrastructure security, containerization, and automation."
  },
  {
    "id": "app-stage-12",
    "company": "Airbus",
    "role": "Software Engineer Intern - Flight Telemetry & Cloud (Python)",
    "contract": "Stage",
    "location": "Toulouse / Paris • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,550 / month",
    "url": "https://www.airbus.com/en/careers",
    "contact": "JobTeaser • Aviation Digital Campus",
    "notes": "Global aerospace leader. Python data engineering pipelines, Docker containers, and flight telemetry indexing."
  },
  {
    "id": "app-stage-13",
    "company": "Koncrete",
    "role": "Stage Développeur Full Stack (React / Python / Node)",
    "contract": "Stage",
    "location": "Paris (11e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,400 – €1,600 / month",
    "url": "https://www.welcometothejungle.com/fr/companies/koncrete",
    "contact": "Welcome to the Jungle • CTO Direct",
    "notes": "Hypergrowth construction-tech startup. Full-stack feature ownership (web portals, back-office, and REST APIs)."
  },
  {
    "id": "app-stage-14",
    "company": "Mirakl",
    "role": "Software Engineer Intern - Marketplace APIs & Core Labs",
    "contract": "Stage",
    "location": "Paris (1er), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month",
    "url": "https://careers.mirakl.com/",
    "contact": "Mirakl Careers • Paris Labs Team",
    "notes": "Marketplace SaaS leader. Core API design, high-volume order ingestion, and distributed systems."
  },
  {
    "id": "app-stage-15",
    "company": "Doctolib",
    "role": "Intern Software Engineer - Backend & Systems",
    "contract": "Stage",
    "location": "Levallois-Perret / Paris • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,700 / month",
    "url": "https://careers.doctolib.fr",
    "contact": "Welcome to the Jungle • University Campus",
    "notes": "High-scale healthtech. Query performance optimization, microservices communication, and sub-100ms API latency."
  },
  {
    "id": "app-stage-16",
    "company": "Qonto",
    "role": "Software Engineer Intern - Core Banking APIs (Python / Go)",
    "contract": "Stage",
    "location": "Paris (9e), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,750 / month",
    "url": "https://qonto.com/fr/careers",
    "contact": "Welcome to the Jungle • Tech Campus Recruiter",
    "notes": "Leading European business finance platform. Transaction reconciliation webhooks and microservices architecture."
  },
  {
    "id": "app-alt-01",
    "company": "Mirakl",
    "role": "Alternance / Full Stack Developer (APIs & Ecosystem)",
    "contract": "Alternance",
    "location": "Paris (1er), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month (Conventionné)",
    "url": "https://careers.mirakl.com/",
    "contact": "Mirakl Careers • Welcome to the Jungle",
    "notes": "Direct match with Zippee Shopify, Easyecomm, and Loginext brand integrations. Highlighted Celery, Redis, and React."
  },
  {
    "id": "app-alt-02",
    "company": "Lemrock",
    "role": "Alternance Full-Stack Software Engineer (Agentic Commerce & APIs)",
    "contract": "Alternance",
    "location": "Paris (Station F - 13e) • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://jobs.stationf.co",
    "contact": "Station F Job Board • Direct Founders",
    "notes": "Deeptech agentic commerce & shopping integrations. High synergy with webhook pipelines and real-time event processing."
  },
  {
    "id": "app-alt-03",
    "company": "Contentsquare",
    "role": "Alternance Backend / Data Platform Engineer (Python / FastAPI)",
    "contract": "Alternance",
    "location": "Paris (8e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,700 / month (Conventionné)",
    "url": "https://contentsquare.com/careers/",
    "contact": "JobTeaser • ISEP Corporate Partner",
    "notes": "Digital experience analytics platform. Matched with Elasticsearch fuzzy indexing and high-throughput REST APIs."
  },
  {
    "id": "app-alt-04",
    "company": "Shippeo",
    "role": "Alternance Backend Engineer (Python / Django / Celery)",
    "contract": "Alternance",
    "location": "Paris (10e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month",
    "url": "https://www.shippeo.com/careers",
    "contact": "JobTeaser • ISEP Career Network",
    "notes": "Real-time supply chain logistics. Exact match with Zippee logistics webhook ingestion & Celery background tasks."
  },
  {
    "id": "app-alt-05",
    "company": "Deezer",
    "role": "Alternance Backend Developer Python (Streaming & Content APIs)",
    "contract": "Alternance",
    "location": "Paris (9e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month (Conventionné)",
    "url": "https://www.deezer.com/careers",
    "contact": "Welcome to the Jungle • Tech Recruiter",
    "notes": "Global music streaming platform. Asynchronous Python backend services, Redis caching layers, and high-volume REST APIs."
  },
  {
    "id": "app-alt-06",
    "company": "Cdiscount",
    "role": "Alternance Développeur Full Stack (React / Python)",
    "contract": "Alternance",
    "location": "Bordeaux / Paris • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,550 / month",
    "url": "https://recrutement.cdiscount.com",
    "contact": "JobTeaser • Campus Partnerships",
    "notes": "Major French e-commerce platform. Multi-brand administrative portals in React and asynchronous Python APIs."
  },
  {
    "id": "app-alt-07",
    "company": "Fabriq",
    "role": "Alternance Full-Stack Software Engineer (React / Python)",
    "contract": "Alternance",
    "location": "Paris (Station F) • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://fabriq.eu",
    "contact": "Station F Job Board • Core Engineering",
    "notes": "Industrial SaaS platform. Real-time factory telemetry dashboards in React and Python backend."
  },
  {
    "id": "app-alt-08",
    "company": "Dassault Systèmes",
    "role": "Alternance Ingénieur Dév Logiciel Cloud & Microservices",
    "contract": "Alternance",
    "location": "Vélizy-Villacoublay (3DS Campus), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month (Conventionné)",
    "url": "https://careers.3ds.com",
    "contact": "JobTeaser • Official ISEP Partnership",
    "notes": "World leader in 3D design & digital mockups. Official ISEP Grande École partner. Cloud backend services and microservices."
  },
  {
    "id": "app-alt-09",
    "company": "Sopra Steria",
    "role": "Alternance Ingénieur Études & Développement Python / Cloud",
    "contract": "Alternance",
    "location": "Paris (La Défense), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,550 – €1,700 / month",
    "url": "https://www.soprasteria.com/carrieres",
    "contact": "JobTeaser • ISEP University Relations",
    "notes": "Major European tech consultancy & core ISEP partner. Enterprise API architectures, Docker containers, and CI/CD pipelines."
  },
  {
    "id": "app-alt-10",
    "company": "Thales",
    "role": "Alternance Ingénieur Études et Dév Logiciel Python / Cloud",
    "contract": "Alternance",
    "location": "Vélizy / Paris Region, France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 – €1,750 / month",
    "url": "https://www.thalesgroup.com/fr/carrieres",
    "contact": "JobTeaser • Official ISEP Partnership",
    "notes": "Official Grande École partner of ISEP Paris. Focus on robust backend architecture, security, and containerization."
  },
  {
    "id": "app-alt-11",
    "company": "Renault Software Factory",
    "role": "Alternance Software Engineer - Connected Vehicles & IoT APIs",
    "contract": "Alternance",
    "location": "Toulouse / Guyancourt, France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,600 / month",
    "url": "https://www.renaultgroup.com/carrieres",
    "contact": "JobTeaser • Automotive Tech Campus",
    "notes": "Renault’s dedicated connected vehicle software factory. High-throughput telemetry webhook ingestion and REST APIs."
  },
  {
    "id": "app-alt-12",
    "company": "Schneider Electric",
    "role": "Alternance Cloud Software Engineer - IoT & Energy (Python / AWS)",
    "contract": "Alternance",
    "location": "Grenoble / Rueil-Malmaison • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 / month",
    "url": "https://www.se.com/fr/fr/about-us/careers/",
    "contact": "JobTeaser • Global IoT Campus",
    "notes": "World leader in digital energy management. AWS IoT, Lambda, Python microservices, and asynchronous event streams."
  },
  {
    "id": "app-alt-13",
    "company": "BNP Paribas CIB Tech",
    "role": "Alternance Développeur Python Backend (Financial APIs & Data)",
    "contract": "Alternance",
    "location": "Montreuil / Paris Region, France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,700 – €1,850 / month (Conventionné)",
    "url": "https://group.bnpparibas/emploi-carriere",
    "contact": "JobTeaser • CIB Tech Campus (ISEP Partner)",
    "notes": "Corporate & Institutional Banking technology. High-reliability Python services, MySQL/Redis caching, and financial data APIs."
  },
  {
    "id": "app-alt-14",
    "company": "Société Générale",
    "role": "Alternance Ingénieur Dév Logiciel Cloud & Microservices (Python)",
    "contract": "Alternance",
    "location": "Fontenay-sous-Bois / Paris, France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,650 – €1,800 / month (Conventionné)",
    "url": "https://careers.societegenerale.com",
    "contact": "JobTeaser • Official ISEP Partnership",
    "notes": "Leading French international banking group. Official ISEP partner. Microservices, automated CI/CD pipelines, and Kubernetes deployments."
  },
  {
    "id": "app-alt-15",
    "company": "Ace Énergie",
    "role": "Alternance Développeur Fullstack (React / Node / Python)",
    "contract": "Alternance",
    "location": "Paris (8e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,550 / month",
    "url": "https://www.welcometothejungle.com/fr/companies/ace-energie",
    "contact": "Welcome to the Jungle • Talent Acquisition",
    "notes": "Energy transition fintech. User-facing React applications, document processing APIs, and cloud services."
  },
  {
    "id": "app-alt-16",
    "company": "LiveCampus Partner",
    "role": "Alternance Développeur Full Stack (Python / SaaS Catalog)",
    "contract": "Alternance",
    "location": "Rosny-sous-Bois / Paris (93), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€1,500 – €1,650 / month",
    "url": "https://www.welcometothejungle.com/fr/jobs",
    "contact": "Welcome to the Jungle • Product Engineering",
    "notes": "SaaS product catalog centralization platform. REST API architecture and multi-tenant admin dashboards."
  },
  {
    "id": "app-jr-01",
    "company": "Doctolib",
    "role": "Junior Backend Engineer (Python / Node.js)",
    "contract": "Junior CDI",
    "location": "Levallois-Perret / Paris • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€48,000 – €54,000 / year",
    "url": "https://careers.doctolib.fr",
    "contact": "Welcome to the Jungle • Talent Acquisition",
    "notes": "Focus on sub-100ms API response times and Elasticsearch query optimization from Careers360."
  },
  {
    "id": "app-jr-02",
    "company": "Partoo",
    "role": "Junior Fullstack Developer (Python / React)",
    "contract": "Junior CDI",
    "location": "Paris (17e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€46,000 – €52,000 / year",
    "url": "https://www.partoo.co/en/careers/",
    "contact": "Welcome to the Jungle • Tech Recruitment",
    "notes": "Direct match with Python/FastAPI backend and React frontend dashboard architecture from Zippee."
  },
  {
    "id": "app-jr-03",
    "company": "Tarmac Technologies",
    "role": "Junior Backend Engineer (Python / Django)",
    "contract": "Junior CDI",
    "location": "Paris (Station F) • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€46,000 – €50,000 / year",
    "url": "https://jobs.stationf.co",
    "contact": "Station F Job Board • Engineering Lead",
    "notes": "Logistics operations tracking. Emphasized -35% order processing latency and MySQL/Redis indexing from Zippee."
  },
  {
    "id": "app-jr-04",
    "company": "Mistral AI",
    "role": "Junior Infrastructure & Systems Engineer (Python / Kubernetes)",
    "contract": "Junior CDI",
    "location": "Paris (1er), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€55,000 – €65,000 / year",
    "url": "https://mistral.ai/careers/",
    "contact": "Direct Careers Portal • Paris HQ",
    "notes": "Europe's flagship frontier AI company based in central Paris. Docker multi-stage builds, K8s orchestration and 99.9% availability."
  },
  {
    "id": "app-jr-05",
    "company": "Qonto",
    "role": "Junior Software Engineer - Microservices (Python / Go)",
    "contract": "Junior CDI",
    "location": "Paris (9e), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€50,000 – €54,000 / year",
    "url": "https://qonto.com/fr/careers",
    "contact": "LinkedIn Easy Apply + Cold InMail",
    "notes": "Mentioned ISEP Paris MSc and financial transaction COD reconciliation architecture."
  },
  {
    "id": "app-jr-06",
    "company": "PayFit",
    "role": "Junior Backend Software Engineer (Node.js / Python / Microservices)",
    "contract": "Junior CDI",
    "location": "Paris / Remote Across France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€48,000 – €54,000 / year",
    "url": "https://payfit.com/careers/",
    "contact": "Welcome to the Jungle • People Team",
    "notes": "HR-tech unicorn with flexible hybrid/remote policy in France. Microservices communication and automated deployment pipelines."
  },
  {
    "id": "app-jr-07",
    "company": "Alan",
    "role": "Junior Software Engineer - Platform & Product (Python / React)",
    "contract": "Junior CDI",
    "location": "Paris / Full Remote France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€54,000 – €60,000 / year",
    "url": "https://alan.com/careers",
    "contact": "Welcome to the Jungle • Direct Tech Careers",
    "notes": "Leading French health insurance unicorn. Culture of written communication and autonomous technical ownership."
  },
  {
    "id": "app-jr-08",
    "company": "Swile",
    "role": "Junior Software Engineer (React / Node / Microservices)",
    "contract": "Junior CDI",
    "location": "Paris / Montpellier, France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€46,000 – €50,000 / year",
    "url": "https://www.swile.co/en-FR/careers",
    "contact": "Welcome to the Jungle • Engineering Lead",
    "notes": "Smart employee benefits card & app. Real-time transaction reconciliation & responsive UI dashboards."
  },
  {
    "id": "app-jr-09",
    "company": "ManoMano",
    "role": "Junior Backend Software Engineer (Python / Microservices)",
    "contract": "Junior CDI",
    "location": "Paris (17e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€46,000 – €52,000 / year",
    "url": "https://www.manomano.com/careers",
    "contact": "Welcome to the Jungle • Tech Hiring",
    "notes": "Leading DIY & home e-commerce marketplace. Direct synergy with Zippee multi-brand integrations and catalog APIs."
  },
  {
    "id": "app-jr-10",
    "company": "Veepee",
    "role": "Junior Software Engineer - Order Processing & Supply Chain",
    "contract": "Junior CDI",
    "location": "Saint-Denis / Paris, France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€45,000 – €49,000 / year",
    "url": "https://careers.veepee.com",
    "contact": "Welcome to the Jungle • Supply Chain Tech",
    "notes": "Major European flash-sales e-commerce platform. Exact match with Zippee order processing cycle reduction (-35%) and webhooks."
  },
  {
    "id": "app-jr-11",
    "company": "Vestiaire Collective",
    "role": "Junior Backend Engineer (Python / FastAPI / Microservices)",
    "contract": "Junior CDI",
    "location": "Paris (2e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€47,000 – €52,000 / year",
    "url": "https://careers.vestiairecollective.com",
    "contact": "Welcome to the Jungle • Engineering Team",
    "notes": "Global luxury circular fashion marketplace. FastAPI microservices, Elasticsearch indexing, and real-time inventory sync."
  },
  {
    "id": "app-jr-12",
    "company": "Dust.tt",
    "role": "Junior Full-Stack Engineer (TypeScript / Python / AI Agents)",
    "contract": "Junior CDI",
    "location": "Paris (Station F / 2e), France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€50,000 – €58,000 / year",
    "url": "https://dust.tt/careers",
    "contact": "Station F Job Board • Founders Direct",
    "notes": "Premier AI agent workspace startup at Station F. Building connectors to enterprise data systems with high engineering quality."
  },
  {
    "id": "app-jr-13",
    "company": "PhotoRoom",
    "role": "Junior Backend Infrastructure Engineer (Python / Cloud / Docker)",
    "contract": "Junior CDI",
    "location": "Paris (9e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€52,000 – €60,000 / year",
    "url": "https://www.photoroom.com/careers",
    "contact": "Welcome to the Jungle • Infrastructure Team",
    "notes": "AI image editing unicorn with millions of daily users. AWS Lambda, S3 pipelines, Docker multi-stage builds, and API performance."
  },
  {
    "id": "app-jr-14",
    "company": "Ekie",
    "role": "Junior Software Engineer (Python / FastAPI)",
    "contract": "Junior CDI",
    "location": "Paris (Station F) • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€44,000 – €48,000 / year",
    "url": "https://ekie.fr",
    "contact": "Station F Job Board • CTO Direct",
    "notes": "Legal & employee support platform based at Station F. Async FastAPI microservices, PostgreSQL, and clean REST APIs."
  },
  {
    "id": "app-jr-15",
    "company": "Pennylane",
    "role": "Junior Backend Engineer (Python / Django / Celery)",
    "contract": "Junior CDI",
    "location": "Paris / Remote Across France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€48,000 – €54,000 / year",
    "url": "https://www.pennylane.com/fr/carrieres/",
    "contact": "Welcome to the Jungle • Engineering Hiring",
    "notes": "All-in-one financial management & accounting unicorn. Heavy Celery task pipelines, MySQL query tuning, and bank sync APIs."
  },
  {
    "id": "app-jr-16",
    "company": "Spendesk",
    "role": "Junior Software Engineer - Core Platform (Node / Python / React)",
    "contract": "Junior CDI",
    "location": "Paris (10e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€48,000 – €53,000 / year",
    "url": "https://www.spendesk.com/careers",
    "contact": "Welcome to the Jungle • Tech Recruitment",
    "notes": "Corporate spend management unicorn. Multi-brand role authorization (RBAC), payment webhooks, and React admin dashboards."
  },
  {
    "id": "app-jr-17",
    "company": "SFEIR",
    "role": "Junior Software Craft & Cloud Engineer (Python / FastAPI / Docker)",
    "contract": "Junior CDI",
    "location": "Paris / Neuilly-sur-Seine, France",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€44,000 – €48,000 / year",
    "url": "https://www.sfeir.com/fr/carrieres/",
    "contact": "JobTeaser / Direct SFEIR Careers",
    "notes": "Elite tech consulting firm specializing in Cloud, DevOps, and modern Python/Go engineering architectures."
  },
  {
    "id": "app-jr-18",
    "company": "Octo Technology",
    "role": "Consultant Développeur Junior Python / FastAPI",
    "contract": "Junior CDI",
    "location": "Paris (8e), France • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€45,000 – €50,000 / year",
    "url": "https://www.octo.com/carrieres",
    "contact": "JobTeaser • Tech Craft Team",
    "notes": "Accenture’s elite software craftsmanship subsidiary in Paris. Clean architecture, TDD, and modern async Python backends."
  },
  {
    "id": "app-jr-19",
    "company": "Zenika",
    "role": "Junior Software Engineer (React / Python / Cloud)",
    "contract": "Junior CDI",
    "location": "Paris / Lyon / Rennes • Hybrid",
    "status": "To Apply",
    "appliedDate": "2026-11-30",
    "followUpDate": "2026-12-14",
    "salary": "€44,000 – €48,000 / year",
    "url": "https://www.zenika.com/jobs",
    "contact": "JobTeaser • Open Source Team",
    "notes": "Open source & agile software craft consultancy. Modern JavaScript/React, Python backend APIs, and Docker/Kubernetes."
  }
];

const INITIAL_PARIS_APPLICATIONS = INITIAL_FRANCE_APPLICATIONS;

const STATUS_CONFIG = {
  'To Apply': { label: 'Target / To Apply', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  'Applied': { label: 'Applied', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  'Screening': { label: 'Screening / HR', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  'Tech Interview': { label: 'Tech Interview', color: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
  'Final Round': { label: 'Final Round', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  'Offer': { label: 'Offer Received', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  'Rejected': { label: 'Archived / Rejected', color: 'bg-neutral-800 text-neutral-400 border-neutral-700' }
};

const CONTRACT_TYPES = ['Stage', 'Alternance', 'Junior CDI', 'Full-time', 'Contract'];

// Verified skills database tied to Satya's real professional achievements
const SKILL_RULES = [
  {
    regex: /\b(python)\b/i,
    name: 'Python',
    category: 'Backend',
    bulletEn: 'Engineered high-throughput backend services and 15+ production REST APIs using Python, FastAPI, and Django.',
    bulletFr: 'Développement de 15+ APIs REST de production et microservices haute performance avec Python, FastAPI et Django.'
  },
  {
    regex: /\b(django|drf)\b/i,
    name: 'Django / DRF',
    category: 'Backend',
    bulletEn: 'Architected Django REST Framework microservices, optimizing query performance by 30% through index and ORM tuning.',
    bulletFr: "Conception d'architectures Django REST Framework avec optimisation des requêtes de base de données de 30%."
  },
  {
    regex: /\b(fastapi)\b/i,
    name: 'FastAPI',
    category: 'Backend',
    bulletEn: 'Built asynchronous FastAPI microservices serving 10K+ daily API requests with sub-100ms response latencies.',
    bulletFr: 'Développement de microservices asynchrones FastAPI traitant 10K+ requêtes/jour avec un temps de réponse inférieur à 100ms.'
  },
  {
    regex: /\b(react|reactjs|frontend)\b/i,
    name: 'React.js',
    category: 'Frontend',
    bulletEn: 'Engineered responsive multi-brand operations dashboards in React with role-based authorization for 20+ operators.',
    bulletFr: "Développement de tableaux de bord multi-marques en React avec gestion des droits d'accès (RBAC) pour 20+ utilisateurs."
  },
  {
    regex: /\b(node|nodejs|express|nestjs)\b/i,
    name: 'Node.js / NestJS',
    category: 'Backend',
    bulletEn: 'Architected NestJS and Node.js microservices serving 500+ institution profiles and real-time event webhooks.',
    bulletFr: "Architecture de microservices NestJS & Node.js desservant 500+ profils et gestion d'événements webhooks en temps réel."
  },
  {
    regex: /\b(docker|container|containers)\b/i,
    name: 'Docker',
    category: 'DevOps',
    bulletEn: 'Containerized multi-tier microservices with optimized multi-stage Docker builds, reducing deployment downtime by 50%.',
    bulletFr: "Conteneurisation via des builds multi-étapes Docker, réduisant les temps d'arrêt de déploiement de 50%."
  },
  {
    regex: /\b(kubernetes|k8s)\b/i,
    name: 'Kubernetes',
    category: 'DevOps',
    bulletEn: 'Managed Kubernetes pod orchestration with automated health checks, rolling updates, and 99.9% service availability.',
    bulletFr: "Gestion de l'orchestration Kubernetes avec déploiements continus sans interruption et 99,9% de disponibilité de service."
  },
  {
    regex: /\b(aws|cloud|s3|lambda|ecs)\b/i,
    name: 'AWS Cloud (ECS/Lambda/S3)',
    category: 'Cloud',
    bulletEn: 'Deployed scalable cloud infrastructure on AWS (ECS, Lambda, S3) with automated GitHub Actions CI/CD.',
    bulletFr: "Déploiement d'infrastructures cloud scalables sur AWS (ECS, Lambda, S3) intégrées aux pipelines GitHub Actions CI/CD."
  },
  {
    regex: /\b(elasticsearch|search|elk)\b/i,
    name: 'Elasticsearch',
    category: 'Search & DB',
    bulletEn: 'Implemented Elasticsearch fuzzy indexing for location-aware discovery, improving query latency by 45%.',
    bulletFr: "Intégration d'indexations Elasticsearch pour moteur de recherche géolocalisé, améliorant le temps de réponse de 45%."
  },
  {
    regex: /\b(redis|caching|cache)\b/i,
    name: 'Redis',
    category: 'Caching',
    bulletEn: 'Implemented Redis caching layers and Pub/Sub message brokers to offload heavy database read queries.',
    bulletFr: "Mise en œuvre de caches Redis et de files Pub/Sub pour éliminer les goulots d'étranglement des bases de données."
  },
  {
    regex: /\b(celery|queue|queues|worker|workers)\b/i,
    name: 'Celery Tasks',
    category: 'Async Processing',
    bulletEn: 'Built distributed asynchronous Celery workers to handle automated transaction pipelines and webhook delivery.',
    bulletFr: "Mise en place de workers asynchrones distribués Celery pour l'exécution de tâches d'arrière-plan et webhooks."
  },
  {
    regex: /\b(shopify|ecommerce|e-commerce|easyecomm|loginext)\b/i,
    name: 'Shopify / E-Commerce',
    category: 'Integrations',
    bulletEn: 'Architected automated Shopify, Easyecomm, and Loginext integrations for 10+ brands, reducing order cycle time by 35%.',
    bulletFr: "Conception d'intégrations e-commerce automatisées (Shopify, Easyecomm, Loginext) pour 10+ marques, réduisant le délai de traitement de 35%."
  },
  {
    regex: /\b(webhook|webhooks|realtime|real-time|event)\b/i,
    name: 'Webhook Automation',
    category: 'Realtime',
    bulletEn: 'Engineered real-time webhook ingestion pipelines for WhatsApp customer notifications (+60% response rate) and COD events.',
    bulletFr: "Création de pipelines d'ingestion de webhooks en temps réel pour notifications WhatsApp (+60% d'engagement) et flux COD."
  },
  {
    regex: /\b(ci\/cd|pipeline|github actions|devops)\b/i,
    name: 'CI/CD Pipelines',
    category: 'DevOps',
    bulletEn: 'Configured automated GitHub Actions CI/CD workflows for linting, testing, and continuous production deployments.',
    bulletFr: 'Automatisation complète de pipelines CI/CD sous GitHub Actions (tests, linting, packaging et déploiement continu).'
  },
  {
    regex: /\b(sql|mysql|postgresql|postgres)\b/i,
    name: 'SQL (MySQL / Postgres)',
    category: 'Database',
    bulletEn: 'Designed normalized relational database schemas in MySQL, optimizing indexing and joins across 500K+ records.',
    bulletFr: 'Modélisation et optimisation de schémas relationnels MySQL avec indexation avancée sur des volumes importants de données.'
  },
  {
    regex: /\b(mongodb|nosql)\b/i,
    name: 'MongoDB',
    category: 'NoSQL',
    bulletEn: 'Constructed document-based data models in MongoDB for high-volume institution profiles and audit logging.',
    bulletFr: 'Modélisation de données orientées documents avec MongoDB pour des architectures de profils et logs à forte volumétrie.'
  },
  {
    regex: /\b(microservice|microservices|distributed)\b/i,
    name: 'Microservices Architecture',
    category: 'Architecture',
    bulletEn: 'Decoupled monolithic services into domain-driven microservices communicating via REST and asynchronous messaging.',
    bulletFr: "Découpage d'architectures monolithiques en microservices événementiels résilients communiquant par API REST."
  }
];

const analyzeJobDescription = (company, role, contract, jdText) => {
  const text = `${jdText} ${role}`.toLowerCase();
  const matched = SKILL_RULES.filter(rule => rule.regex.test(text));
  
  // If few or no matches, default to core strongest skills
  const finalSkills = matched.length >= 2 
    ? matched 
    : [SKILL_RULES[0], SKILL_RULES[2], SKILL_RULES[5], SKILL_RULES[11]]; // Python, FastAPI, Docker, Shopify

  const matchPercent = Math.min(97, Math.max(76, Math.round((finalSkills.length / 5) * 85) + 12));
  
  const bulletsEn = finalSkills.slice(0, 4).map(s => s.bulletEn);
  const bulletsFr = finalSkills.slice(0, 4).map(s => s.bulletFr);
  
  const pitchEn = `Subject: Application: ${role || 'Software Engineer'} - Satya Narendra Reddy Budati (ISEP Paris)\n\nHi Hiring Team at ${company || 'your team'},\n\nI am writing to express my strong interest in the ${role || 'Software Engineer'} opening at ${company || 'your company'}. Currently completing my Master of Science in Computer Science at ISEP Paris, I bring 2+ years of production full stack and backend engineering experience from Zippee, where I architected high-performance APIs, Docker/Kubernetes deployments, and real-time webhook automations.\n\nKey areas where my background directly matches your requirements:\n${bulletsEn.map(b => '• ' + b).join('\n')}\n\nGiven ${company || 'your team'}'s technical ambitions and engineering culture, I would be thrilled to bring my production rigor to your team under an ${contract} contract. Would you be open to a brief 10-minute introductory conversation?\n\nInteractive Portfolio & Telemetry: https://satyanarendrareddybudati.netlify.app/\nGitHub: https://github.com/sathyanarendrareddybudati\nLinkedIn: https://www.linkedin.com/in/satya-narendra-reddy-b505aa192/\n\nBest regards,\nSatya Narendra Reddy Budati\nISEP Paris • MSc Computer Science`;

  const pitchFr = `Objet : Candidature : ${role || 'Ingénieur Logiciel'} (${contract}) - Satya Narendra Reddy Budati (ISEP Paris)\n\nBonjour l'équipe Recrutement chez ${company || 'votre équipe'},\n\nActuellement étudiant en Master of Science en Informatique à l'ISEP Paris et fort de 2 années d'expérience en production chez Zippee en développement backend et intégrations distribuées, je souhaite vivement contribuer aux projets techniques de ${company || 'votre entreprise'} sur le poste de ${role || 'Développeur'}.\n\nCe que j'apporte concrètement à votre équipe technique :\n${bulletsFr.map(b => '• ' + b).join('\n')}\n\nHabitué aux environnements de production rigoureux (Docker, Kubernetes, APIs REST à fort trafic, réduction des temps d'arrêt de 50%), je suis disponible pour débuter en contrat ${contract}.\n\nPortfolio interactif : https://satyanarendrareddybudati.netlify.app/\nGitHub : https://github.com/sathyanarendrareddybudati\nLinkedIn : https://www.linkedin.com/in/satya-narendra-reddy-b505aa192/\n\nAu plaisir d'échanger avec vous lors d'un bref entretien,\nSatya Narendra Reddy Budati\nÉlève-Ingénieur ISEP Paris`;

  return {
    score: matchPercent,
    skills: finalSkills,
    bulletsEn,
    bulletsFr,
    pitchEn,
    pitchFr
  };
};

export default function ApplicationTracker({ onBack }) {
  // Authentication PIN state
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('satya_tracker_authenticated') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Applications Data state
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_PARIS_APPLICATIONS;
  });

  // Filters & Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [contractFilter, setContractFilter] = useState('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);

  // AI Tailor Modal State
  const [isTailorOpen, setIsTailorOpen] = useState(false);
  const [tailorForm, setTailorForm] = useState({
    company: '',
    role: '',
    contract: 'Alternance',
    jdText: ''
  });
  const [tailorResult, setTailorResult] = useState(null);
  const [tailorTab, setTailorTab] = useState('pitchEn'); // 'pitchEn' | 'pitchFr' | 'bullets'
  const [copiedKey, setCopiedKey] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    contract: 'Alternance',
    location: 'Paris, France • Hybrid',
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0],
    followUpDate: '',
    salary: '',
    url: '',
    contact: '',
    notes: ''
  });

  // Save applications to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }, [applications]);

  // Handle Passcode Unlock
  const handleUnlock = (e) => {
    e.preventDefault();
    const storedPin = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
    if (pinInput.trim() === storedPin) {
      sound.playAccess();
      setIsAuthenticated(true);
      localStorage.setItem('satya_tracker_authenticated', 'true');
      setPinError('');
    } else {
      sound.playClick();
      setPinError('Invalid passcode. Hint: Default PIN is 0608');
    }
  };

  const handleLock = () => {
    sound.playClick();
    setIsAuthenticated(false);
    localStorage.removeItem('satya_tracker_authenticated');
  };

  // Open Tailor Modal
  const openTailorModal = () => {
    sound.playClick();
    setIsTailorOpen(true);
  };

  // Run ATS Analyzer on Job Description
  const handleRunTailor = (e) => {
    e.preventDefault();
    if (!tailorForm.jdText.trim()) return;
    sound.playAccess();
    const result = analyzeJobDescription(
      tailorForm.company,
      tailorForm.role,
      tailorForm.contract,
      tailorForm.jdText
    );
    setTailorResult(result);
  };

  // Copy to clipboard helper
  const handleCopy = (text, key) => {
    sound.playClick();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2500);
  };

  // 1-Click Save directly from Tailor to Tracker
  const handleSaveTailoredToTracker = () => {
    sound.playAccess();
    const newApp = {
      id: `app-${Date.now()}`,
      company: tailorForm.company || 'Target Company',
      role: tailorForm.role || 'Software Engineer',
      contract: tailorForm.contract,
      location: 'Paris, France • Hybrid',
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      followUpDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      salary: tailorForm.contract === 'Alternance' ? '€1,650 / month' : '€48K - €55K / yr',
      url: '',
      contact: 'Recruiting / HR Team',
      notes: `ATS Match: ${tailorResult?.score}%\nMatched Keywords: ${tailorResult?.skills.map(s => s.name).join(', ')}\n\nTailored Bullets:\n${tailorResult?.bulletsEn.map(b => '• ' + b).join('\n')}`
    };
    setApplications(prev => [newApp, ...prev]);
    setIsTailorOpen(false);
  };

  // Reload the curated 16 France tech opportunities
  const handleReloadCatalog = () => {
    sound.playClick();
    if (window.confirm('Reset/reload the 16 curated France opportunities from Welcome to the Jungle, JobTeaser & Station F?')) {
      sound.playAccess();
      setApplications(INITIAL_FRANCE_APPLICATIONS);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_FRANCE_APPLICATIONS));
      } catch {
        // ignore
      }
    }
  };

  // Open Add Modal
  const openAddModal = () => {
    sound.playClick();
    setEditingApp(null);
    setFormData({
      company: '',
      role: '',
      contract: 'Alternance',
      location: 'Paris, France • Hybrid',
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      followUpDate: '',
      salary: '',
      url: '',
      contact: '',
      notes: ''
    });
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (app) => {
    sound.playClick();
    setEditingApp(app);
    setFormData({ ...app });
    setIsModalOpen(true);
  };

  // Save Form (Create or Update)
  const handleSaveApp = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) return;

    sound.playAccess();

    if (editingApp) {
      // Update
      setApplications(prev =>
        prev.map(app => (app.id === editingApp.id ? { ...formData, id: app.id } : app))
      );
    } else {
      // Create
      const newApp = {
        ...formData,
        id: `app-${Date.now()}`
      };
      setApplications(prev => [newApp, ...prev]);
    }

    setIsModalOpen(false);
  };

  // Delete Application
  const handleDeleteApp = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Delete this application record?')) {
      sound.playClick();
      setApplications(prev => prev.filter(app => app.id !== id));
    }
  };

  // Quick Status Switch directly from card
  const handleQuickStatus = (id, newStatus, e) => {
    e.stopPropagation();
    sound.playClick();
    setApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  // Export JSON Backup
  const handleExportData = () => {
    sound.playClick();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(applications, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `satya_job_applications_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON Backup
  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          sound.playAccess();
          setApplications(imported);
          alert(`Successfully imported ${imported.length} applications!`);
        }
      } catch {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  // Filtered Applications
  const filteredApps = applications.filter(app => {
    const query = search.toLowerCase();
    const matchesSearch =
      app.company.toLowerCase().includes(query) ||
      app.role.toLowerCase().includes(query) ||
      (app.location && app.location.toLowerCase().includes(query)) ||
      (app.contact && app.contact.toLowerCase().includes(query)) ||
      (app.notes && app.notes.toLowerCase().includes(query));

    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const matchesContract = contractFilter === 'ALL' || app.contract === contractFilter || (contractFilter === 'Stage (Internship)' && app.contract === 'Stage') || (contractFilter === 'Junior CDI' && (app.contract === 'Junior CDI' || app.contract === 'CDI'));

    return matchesSearch && matchesStatus && matchesContract;
  });

  // Calculate Metrics
  const totalTracked = applications.length;
  const toApplyCount = applications.filter(a => a.status === 'To Apply').length;
  const appliedCount = applications.filter(a => a.status === 'Applied').length;
  const inInterview = applications.filter(a => a.status === 'Tech Interview' || a.status === 'Final Round' || a.status === 'Screening').length;
  const offers = applications.filter(a => a.status === 'Offer').length;

  // ----------------------------------------------------
  // Render: Passcode Gate if not authenticated
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07070a] text-slate-100 flex items-center justify-center p-4 relative selection:bg-red-500 selection:text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-transparent to-black pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl cyber-glass border border-red-500/40 shadow-2xl z-10"
        >
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 mx-auto mb-5 shadow-neon-red-sm">
            <Lock className="w-7 h-7" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black font-display text-white text-center tracking-wide uppercase">
            PRIVATE APPLICATION PORTAL
          </h2>
          <p className="text-xs font-mono text-neutral-400 text-center mt-1.5 mb-6">
            Restricted area: Enter your security PIN to manage private job and internship applications.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1.5">
                SECURITY PASSCODE
              </label>
              <div className="relative">
                <input
                  type="password"
                  autoFocus
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 4-digit PIN (e.g. 0608)"
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-red-500 text-center tracking-widest text-lg font-mono text-white placeholder-neutral-600 focus:outline-none transition-colors"
                />
                <Key className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
              {pinError && (
                <p className="text-[11px] font-mono text-rose-400 mt-2 text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{pinError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              onClick={() => sound.playClick()}
              className="w-full py-3.5 rounded-xl btn-cyber-primary text-xs font-mono font-bold tracking-wider uppercase shadow-neon-red flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>AUTHENTICATE & UNLOCK</span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-500">
            <span>DEFAULT PIN: 0608</span>
            <button
              onClick={() => {
                sound.playClick();
                if (onBack) onBack();
              }}
              className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Portfolio</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ----------------------------------------------------
  // Render: Main Tracker Dashboard (Authenticated)
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-[#07070a] text-slate-100 p-3 sm:p-6 lg:p-8 relative selection:bg-red-500 selection:text-white">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Top Bar Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => {
                sound.playClick();
                if (onBack) onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 text-neutral-300 text-xs font-mono transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-red-500" />
              <span>Back to Public Portfolio</span>
            </button>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              PRIVATE LEDGER
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-wide uppercase">
            JOB & INTERNSHIP <span className="text-red-500">TRACKER</span>
          </h1>
          <p className="text-xs font-mono text-neutral-400">
            Frontend-only application manager • Data stored in browser localStorage • Paris & European Market
          </p>
        </div>

        {/* Action Controls Top Right */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Export JSON */}
          <button
            onClick={handleExportData}
            title="Download JSON backup"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-all"
          >
            <Download className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline">Export JSON</span>
          </button>

          {/* Import JSON */}
          <label
            title="Import JSON backup"
            className="cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-all"
          >
            <Upload className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline">Import</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              className="hidden"
            />
          </label>

          {/* Reload France Catalog */}
          <button
            onClick={handleReloadCatalog}
            title="Reload 16 curated France opportunities (Welcome to the Jungle, JobTeaser, Station F)"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs font-mono text-neutral-300 hover:text-cyan-400 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Sync France Jobs</span>
          </button>

          {/* Lock Button */}
          <button
            onClick={handleLock}
            title="Lock Portal"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 border border-white/10 text-xs font-mono text-neutral-300 hover:text-red-400 transition-all"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lock</span>
          </button>

          {/* AI ATS Tailor Button */}
          <button
            onClick={openTailorModal}
            title="Paste Job Description to generate tailored resume bullets & cold outreach"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-red-500/20 hover:from-purple-500/30 hover:to-red-500/30 border border-purple-500/40 text-xs font-mono font-bold text-purple-300 hover:text-white transition-all shadow-neon-purple-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>AI ATS Tailor</span>
          </button>

          {/* New Application CTA */}
          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl btn-cyber-primary text-xs font-mono font-bold tracking-wider shadow-neon-red-sm uppercase"
          >
            <Plus className="w-4 h-4" />
            <span>Add Application</span>
          </button>
        </div>
      </div>

      {/* Analytics Telemetry Ribbon */}
      <div className="max-w-7xl mx-auto my-6 grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-400">
            {toApplyCount}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Target / Ready To Apply
          </div>
        </div>

        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-blue-400">
            {appliedCount}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Submitted (Applied)
          </div>
        </div>

        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-purple-400">
            {inInterview}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Screening & Interviews
          </div>
        </div>

        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
            {offers}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Offers Secured
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 relative z-10">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, tech (Python, React...), platform (JobTeaser, WTTJ)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1">STATUS:</span>
          {['ALL', 'To Apply', 'Applied', 'Screening', 'Tech Interview', 'Final Round', 'Offer', 'Rejected'].map((st) => (
            <button
              key={st}
              onClick={() => {
                sound.playClick();
                setStatusFilter(st);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all shrink-0 ${
                statusFilter === st
                  ? 'bg-red-500 text-white shadow-neon-red-sm border border-red-400'
                  : 'bg-white/[0.03] text-neutral-400 border border-white/[0.06] hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Platform & Contract Quick Filter Pills */}
      <div className="max-w-7xl mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 relative z-10">
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1">PLATFORM:</span>
          {['ALL', 'JobTeaser', 'Welcome to the Jungle', 'Station F', 'LinkedIn'].map((plat) => (
            <button
              key={plat}
              onClick={() => {
                sound.playClick();
                setSearch(plat === 'ALL' ? '' : plat);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all shrink-0 ${
                (plat === 'ALL' && !search) || (plat !== 'ALL' && search === plat)
                  ? 'bg-cyan-500 text-black font-extrabold border border-cyan-300'
                  : 'bg-white/[0.03] text-neutral-400 border border-white/[0.06] hover:text-white'
              }`}
            >
              {plat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1">CONTRACT:</span>
          {['ALL', 'Stage (Internship)', 'Alternance', 'Junior CDI'].map((ct) => (
            <button
              key={ct}
              onClick={() => {
                sound.playClick();
                setContractFilter(ct);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all shrink-0 ${
                contractFilter === ct
                  ? 'bg-purple-500 text-white shadow-neon-purple-sm border border-purple-300'
                  : 'bg-white/[0.03] text-neutral-400 border border-white/[0.06] hover:text-white'
              }`}
            >
              {ct}
            </button>
          ))}
        </div>
      </div>

      {/* Applications Cards Grid */}
      <div className="max-w-7xl mx-auto relative z-10">
        {filteredApps.length === 0 ? (
          <div className="text-center py-16 rounded-3xl cyber-glass border border-white/[0.08] p-8 max-w-md mx-auto">
            <Building className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white font-display uppercase">No applications found</h3>
            <p className="text-xs font-mono text-neutral-400 mt-1 mb-4">
              Try adjusting your search filters or add a new job application.
            </p>
            <button
              onClick={openAddModal}
              className="px-4 py-2 rounded-xl btn-cyber-primary text-xs font-mono font-bold"
            >
              Add New Application
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredApps.map((app) => {
                const statusStyle = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied'];

                return (
                  <motion.div
                    key={app.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="p-5 rounded-2xl cyber-glass border border-white/[0.08] hover:border-red-500/40 hover:shadow-neon-red transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Header of Card */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold font-display text-white group-hover:text-red-400 transition-colors">
                              {app.company}
                            </h3>
                            <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-[10px] font-mono text-neutral-300 border border-white/10">
                              {app.contract}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-slate-300 font-sans mt-0.5">
                            {app.role}
                          </p>
                        </div>

                        {/* Card Action Buttons */}
                        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          {app.url && (
                            <a
                              href={app.url}
                              target="_blank"
                              rel="noreferrer"
                              title="Open Job Posting"
                              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            onClick={() => openEditModal(app)}
                            title="Edit Record"
                            className="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-white/10 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteApp(app.id, e)}
                            title="Delete"
                            className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Location, Salary & Source Platform */}
                      <div className="space-y-1 text-[11px] font-mono text-neutral-400 mb-3">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                          <span className="truncate">{app.location}</span>
                        </div>
                        {app.salary && (
                          <div className="flex items-center gap-1.5 truncate text-emerald-400">
                            <DollarSign className="w-3 h-3 shrink-0" />
                            <span className="truncate">{app.salary}</span>
                          </div>
                        )}
                        {app.contact && (
                          <div className="flex items-center gap-1.5 truncate text-cyan-400/90">
                            <Building className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="truncate">{app.contact}</span>
                          </div>
                        )}
                      </div>

                      {/* Notes snippet */}
                      {app.notes && (
                        <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed bg-black/40 p-2.5 rounded-xl border border-white/[0.04] mb-4">
                          {app.notes}
                        </p>
                      )}
                    </div>

                    {/* Footer of Card: Quick Status & Dates */}
                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                      {/* Quick Status Select */}
                      <select
                        value={app.status}
                        onChange={(e) => handleQuickStatus(app.id, e.target.value, e)}
                        className={`text-[10px] font-mono font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer bg-black/70 ${statusStyle.color}`}
                      >
                        {Object.keys(STATUS_CONFIG).map(s => (
                          <option key={s} value={s} className="bg-neutral-900 text-white">
                            {s}
                          </option>
                        ))}
                      </select>

                      {/* Applied Date */}
                      <div className="text-[10px] font-mono text-neutral-500 text-right">
                        <span>Applied: {app.appliedDate}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Modal Dialog: Add / Edit Application */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0c0c14] border border-red-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-white bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl sm:text-2xl font-bold font-display text-white mb-1 uppercase">
                {editingApp ? 'EDIT APPLICATION RECORD' : 'NEW JOB / INTERNSHIP ENTRY'}
              </h2>
              <p className="text-xs font-mono text-neutral-400 mb-6">
                All records persist locally in your browser storage.
              </p>

              <form onSubmit={handleSaveApp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      COMPANY NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Doctolib, Mirakl, Datadog"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Role Title */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      ROLE TITLE *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="e.g. Full Stack Engineer / Alternant"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Contract Type */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      CONTRACT TYPE
                    </label>
                    <select
                      value={formData.contract}
                      onChange={(e) => setFormData({ ...formData, contract: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    >
                      {CONTRACT_TYPES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      CURRENT STATUS
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    >
                      {Object.keys(STATUS_CONFIG).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      LOCATION
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Paris, France • Hybrid"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Applied Date */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      APPLIED DATE
                    </label>
                    <input
                      type="date"
                      value={formData.appliedDate}
                      onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Follow-up Date */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      FOLLOW-UP DATE
                    </label>
                    <input
                      type="date"
                      value={formData.followUpDate}
                      onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Salary / Compensation */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      SALARY / STIPEND
                    </label>
                    <input
                      type="text"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      placeholder="e.g. €1,600/mo or €48K"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Job Posting URL */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      JOB POSTING LINK (URL)
                    </label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Contact Person */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      RECRUITER / CONTACT
                    </label>
                    <input
                      type="text"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="e.g. Marie Laurent (LinkedIn)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                {/* Notes & Interview Prep */}
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                    NOTES & INTERVIEW FOCUS
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Key highlights from your Zippee or Careers360 experience to mention, next interview rounds, tech test questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500 resize-none"
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-mono text-neutral-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl btn-cyber-primary text-xs font-mono font-bold tracking-wider"
                  >
                    {editingApp ? 'Update Record' : 'Save Application'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Dialog: AI ATS Job Tailor */}
      <AnimatePresence>
        {isTailorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTailorOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-[#0c0c14] border border-purple-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl z-10 max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsTailorOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-white bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-1">
                <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-white uppercase">
                  AI ATS TAILOR & RECRUITER PITCH
                </h2>
              </div>
              <p className="text-xs font-mono text-neutral-400 mb-6">
                Paste any Job Description (LinkedIn, Welcome to the Jungle, Indeed) to analyze keyword match, generate customized resume bullet points, and craft high-converting cold pitches in English and French.
              </p>

              {/* Form Input Section */}
              <form onSubmit={handleRunTailor} className="space-y-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      TARGET COMPANY
                    </label>
                    <input
                      type="text"
                      required
                      value={tailorForm.company}
                      onChange={(e) => setTailorForm({ ...tailorForm, company: e.target.value })}
                      placeholder="e.g. Doctolib, Mirakl"
                      className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      ROLE TITLE
                    </label>
                    <input
                      type="text"
                      required
                      value={tailorForm.role}
                      onChange={(e) => setTailorForm({ ...tailorForm, role: e.target.value })}
                      placeholder="e.g. Backend Developer"
                      className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      CONTRACT TYPE
                    </label>
                    <select
                      value={tailorForm.contract}
                      onChange={(e) => setTailorForm({ ...tailorForm, contract: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-purple-500"
                    >
                      {CONTRACT_TYPES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                    PASTE JOB DESCRIPTION (JD)
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={tailorForm.jdText}
                    onChange={(e) => setTailorForm({ ...tailorForm, jdText: e.target.value })}
                    placeholder="Paste the full job description here (requirements, tech stack, missions, responsibilities)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-neon-purple transition-all"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Analyze & Tailor Application</span>
                  </button>
                </div>
              </form>

              {/* Analysis & Output Results */}
              {tailorResult && (
                <div className="space-y-5 pt-5 border-t border-white/10">
                  {/* ATS Telemetry Banner */}
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center font-mono font-black text-xl text-purple-300">
                        {tailorResult.score}%
                      </div>
                      <div>
                        <div className="text-xs font-bold font-mono text-white uppercase flex items-center gap-1.5">
                          <span>ATS Alignment Score</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/30">
                            High Match
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-neutral-400">
                          {tailorResult.skills.length} core competencies matched from your Zippee & Careers360 track record.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleSaveTailoredToTracker}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl btn-cyber-primary text-xs font-mono font-bold tracking-wider uppercase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Save Directly to Tracker</span>
                    </button>
                  </div>

                  {/* Matched Skill Badges */}
                  <div>
                    <div className="text-[10px] font-mono uppercase text-neutral-400 mb-2">
                      MATCHED STACK & KEYWORDS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tailorResult.skills.map(s => (
                        <span
                          key={s.name}
                          className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-mono font-medium flex items-center gap-1"
                        >
                          <Check className="w-3 h-3 text-purple-400" />
                          <span>{s.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tab Selector */}
                  <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                    <button
                      type="button"
                      onClick={() => setTailorTab('pitchEn')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        tailorTab === 'pitchEn'
                          ? 'bg-purple-500 text-white shadow-neon-purple-sm'
                          : 'bg-white/[0.03] text-neutral-400 hover:text-white'
                      }`}
                    >
                      Recruiter Pitch (English)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTailorTab('pitchFr')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        tailorTab === 'pitchFr'
                          ? 'bg-purple-500 text-white shadow-neon-purple-sm'
                          : 'bg-white/[0.03] text-neutral-400 hover:text-white'
                      }`}
                    >
                      Recruiter Pitch (Français)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTailorTab('bullets')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        tailorTab === 'bullets'
                          ? 'bg-purple-500 text-white shadow-neon-purple-sm'
                          : 'bg-white/[0.03] text-neutral-400 hover:text-white'
                      }`}
                    >
                      Tailored Resume Bullets
                    </button>
                  </div>

                  {/* Tab Content */}
                  <div className="relative">
                    {tailorTab === 'pitchEn' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                          <span>Ready to send on LinkedIn / Email to Hiring Manager</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tailorResult.pitchEn, 'pitchEn')}
                            className="flex items-center gap-1 text-purple-400 hover:text-white transition-colors"
                          >
                            {copiedKey === 'pitchEn' ? (
                              <>
                                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy English Pitch</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                          {tailorResult.pitchEn}
                        </pre>
                      </div>
                    )}

                    {tailorTab === 'pitchFr' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                          <span>Idéal pour les recruteurs et managers en France</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tailorResult.pitchFr, 'pitchFr')}
                            className="flex items-center gap-1 text-purple-400 hover:text-white transition-colors"
                          >
                            {copiedKey === 'pitchFr' ? (
                              <>
                                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copié !</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copier le Message Français</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                          {tailorResult.pitchFr}
                        </pre>
                      </div>
                    )}

                    {tailorTab === 'bullets' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                          <span>Drop these directly into your CV experience section</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tailorResult.bulletsEn.map(b => '• ' + b).join('\n'), 'bullets')}
                            className="flex items-center gap-1 text-purple-400 hover:text-white transition-colors"
                          >
                            {copiedKey === 'bullets' ? (
                              <>
                                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Resume Bullets</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-2 text-xs font-mono text-slate-200">
                          {tailorResult.bulletsEn.map((b, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <span className="text-purple-400 font-bold">•</span>
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
