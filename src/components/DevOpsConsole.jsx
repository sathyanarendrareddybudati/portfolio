import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles, Send, CornerDownLeft, Play, Globe } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

const VALID_COMMANDS = [
  'whoami', 'about', 'experience', 'skills', 'projects', 
  'github', 'education', 'resume', 'contact', 'status', 'deploy', 'docker ps', 'tracker', 'help', 'clear'
];

export default function DevOpsConsole({ onResumeOpen, onOpenTracker }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const [history, setHistory] = useState([
    { type: 'sys', text: 'SATYA_OS v3.5 (x86_64-apple-darwin-paris)' },
    { type: 'sys', text: 'Type a command, use TAB for autocomplete, or UP/DOWN arrows for history.' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(-1);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const quickCommands = [
    'whoami', 'about', 'experience', 'skills', 'projects', 
    'github', 'education', 'resume', 'deploy', 'contact', 'clear'
  ];

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    sound.playClick();
    
    // Store in command history
    setCommandHistory((prev) => [rawCmd, ...prev]);
    setHistoryPointer(-1);

    const newHistory = [...history, { type: 'user', text: `satya@developer-terminal:~$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `AVAILABLE TERMINAL COMMANDS:
  • whoami      - Quick developer bio, roles & Paris mobility
  • about       - Professional background & current technical interests
  • experience  - Career timeline (Zippee, Careers360 metrics)
  • skills      - Technology stack across Frontend, Backend, DevOps & DB
  • projects    - Key verified production systems & architecture
  • github      - Live GitHub telemetry & repository statistics
  • education   - MSc at ISEP Paris & B.Tech at LPU credentials
  • resume      - Open official curriculum vitae PDF modal
  • contact     - Direct email, phone, location & communication channels
  • status      - Real-time cloud nodes, API latency & availability
  • docker ps   - List active containerized microservices
  • deploy      - Simulated CI/CD GitHub Actions rolling update
  • clear       - Clear terminal console screen`
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `DEVELOPER IDENTITY:
• Name:       Budati Satya Narendra Reddy
• Roles:      Full Stack Developer • Backend Architect • DevOps Engineer
• Education:  Master of Science in Computer Science @ ISEP Paris (2025–2027)
• Bachelor:   B.Tech in Computer Science @ Lovely Professional University (2019–2023)
• Location:   Ivry-sur-Seine (Paris Area), France
• Contract:   Open for Alternance / Stage de fin d'études / CDI`
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          text: `ABOUT SATYA NARENDRA:
Full Stack and DevOps Engineer with 2+ years of professional production experience.
Specialized in bridging high-throughput microservices (Django, FastAPI, Node.js) with reactive frontends (React) and resilient containerized pipelines (Docker, Kubernetes on AWS).

CURRENT TECHNICAL INTERESTS:
• Event-driven microservice architectures & asynchronous webhook consumers
• Distributed consensus protocols, Kafka/Redis queue partitioning & idempotency
• Automated CI/CD pipelines & zero-downtime rolling Kubernetes updates
• AI agentic orchestration & full-stack LLM tool integrations`
        });
        break;

      case 'experience':
        newHistory.push({
          type: 'output',
          text: `PROFESSIONAL EXPERIENCE:
[1] Zippee — Full Stack Developer (Jul 2023 – Jul 2025)
    • 10+ brand integrations with Shopify, Easyecomm & Loginext
    • -35% order turnaround time | 99.9% service availability
    • Real-time WhatsApp webhook pipeline (+60% response rate)
    • 15+ REST APIs & Multi-brand role-based merchant portal
    • CI/CD with Docker & Kubernetes container orchestration

[2] Careers360 — Backend Developer Intern (Dec 2022 – Jun 2023)
    • Django REST & NestJS microservices serving 100K+ monthly visits
    • Elasticsearch cluster indexing 500+ schools (-45% query latency)
    • High-throughput institution profile API (<100ms response)`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `CORE TECHNICAL ARSENAL:
• FRONTEND:   React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS
• BACKEND:    Python, Django, FastAPI, Node.js, NestJS
• DEVOPS:     Docker, Kubernetes, GitHub Actions CI/CD, AWS (ECS, S3, Lambda)
• DATABASES:  MySQL, MongoDB, Elasticsearch, Redis 7.0, Celery Queues`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `VERIFIED PRODUCTION PROJECTS:
• [01] E-Commerce Integration Platform (Shopify, WMS, TMS sync, -35% latency)
• [02] Real-Time WhatsApp Webhook Pipeline (Celery + Redis, +60% response rate)
• [03] Location-Aware School Discovery Engine (Elasticsearch, 500+ schools, -45% latency)
• [04] High-Throughput Profile Microservice (NestJS + Mongo, sub-100ms, 10K+ req/day)
• [05] Multi-Brand Merchant Dashboard (15+ REST APIs, RBAC, 20+ operators)
• [06] Cloud CI/CD & Kubernetes Pipeline (-50% deployment downtime)`
        });
        break;

      case 'github':
        newHistory.push({
          type: 'output',
          text: `GITHUB TELEMETRY:
• Profile:        https://github.com/sathyanarendrareddybudati
• Public Repos:   47+ repositories
• Primary Stacks: JavaScript, Python, Java, PHP
• Key Repos:      portfolio, CampaignOS, zookeeper-like-system, pinterest_backend
• Member Since:   2021`
        });
        break;

      case 'education':
        newHistory.push({
          type: 'output',
          text: `ACADEMIC CREDENTIALS:
• Master of Science in Computer Science (2025 – 2027)
  Institution: ISEP Paris (Grande École d'ingénieurs)
  Location:    Paris, France
  Focus:       Distributed systems, cloud architectures, microservices & AI

• Bachelor of Technology in Computer Science (2019 – 2023)
  Institution: Lovely Professional University
  Location:    India
  Focus:       Data structures, algorithms, databases, web engineering`
        });
        break;

      case 'resume':
        if (onResumeOpen) {
          onResumeOpen();
        } else {
          window.open('/BSatya_Resume.pdf', '_blank');
        }
        newHistory.push({
          type: 'output',
          text: 'Opening verified curriculum vitae modal: BSatya_Resume.pdf ...'
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `DIRECT COMMUNICATION:
• Email:    satyareddy0608@gmail.com
• Phone:    +33 759054637
• Location: Ivry-sur-Seine (Paris Area), France
• LinkedIn: linkedin.com/in/satyanarendra-reddy-b505aa192/
• GitHub:   github.com/sathyanarendrareddybudati`
        });
        break;

      case 'status':
        newHistory.push({
          type: 'output',
          text: `LIVE CLOUD TELEMETRY:
• Node:             Netlify Edge (Paris Region)
• Cluster:          AWS ECS / Kubernetes (prod-k8s-paris)
• API Response:     14ms average
• Service Uptime:   99.9% SLA
• Queue Engine:     Celery + Redis 7.0 Active`
        });
        break;

      case 'docker ps':
        newHistory.push({
          type: 'output',
          text: `CONTAINER ID   IMAGE                 STATUS         PORTS
a81f87caf8ee   zippee-webhook-srv    Up 42 days     0.0.0.0:8000->8000/tcp
d94c921fe12a   careers360-elastic    Up 180 days    0.0.0.0:9200->9200/tcp
e781192ab30c   redis-cluster:7.0     Up 42 days     0.0.0.0:6379->6379/tcp
c559812401ba   react-portal-ui:v3    Up 14 days     0.0.0.0:3000->80/tcp`
        });
        break;

      case 'deploy':
        newHistory.push({
          type: 'output',
          text: `[GITHUB ACTIONS] Deploy pipeline initiated...
> Running pytest & linter suite... [PASSED 48/48 tests]
> Multi-stage Docker build: ghcr.io/satya/cloud-core:latest...
> Pushing container image to AWS ECR... [SUCCESS]
> Rolling update on Kubernetes cluster (prod-k8s-paris)...
> Pods healthy: 6/6 | Service Availability: 99.9%
DEVOPS DEPLOYMENT SUCCESSFUL IN 1.84s!`
        });
        sound.playAccess();
        break;

      case 'tracker':
      case 'portal':
      case 'jobs':
        newHistory.push({
          type: 'output',
          text: 'Opening private job & internship application ledger (passcode protected)...'
        });
        sound.playAccess();
        if (onOpenTracker) {
          setTimeout(() => {
            onOpenTracker();
          }, 600);
        }
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${cmd}". Type "help" to see available commands.`
        });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    // Autocomplete on Tab
    if (e.key === 'Tab') {
      e.preventDefault();
      const current = input.trim().toLowerCase();
      if (!current) return;
      const match = VALID_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        setInput(match);
      }
      return;
    }

    // Up Arrow for History
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextPointer = Math.min(historyPointer + 1, commandHistory.length - 1);
      setHistoryPointer(nextPointer);
      setInput(commandHistory[nextPointer]);
      return;
    }

    // Down Arrow for History
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer > 0) {
        const nextPointer = historyPointer - 1;
        setHistoryPointer(nextPointer);
        setInput(commandHistory[nextPointer]);
      } else if (historyPointer === 0) {
        setHistoryPointer(-1);
        setInput('');
      }
      return;
    }

    // Execute on Enter
    if (e.key === 'Enter') {
      executeCommand(input);
    }
  };

  return (
    <section id="terminal" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 relative z-10 px-2">
        <p className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2">
          {lang === 'FR' ? 'CLI DÉVELOPPEUR' : 'DEVELOPER CLI INTERFACE'}
        </p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase inline-block relative">
          INTERACTIVE TERMINAL<span className="text-red-500">.</span>
        </h2>
        <p className="text-neutral-400 text-xs sm:text-sm mt-2 font-mono">
          {lang === 'FR' ? 'Tapez une commande, utilisez [TAB] pour l\'autocomplétion ou cliquez sur un raccourci.' : 'Type a command, use [TAB] to autocomplete, or click a shortcut chip below.'}
        </p>
      </div>

      {/* Terminal Window */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#090a0f] border border-red-500/30 overflow-hidden shadow-2xl relative z-10">
        
        {/* Terminal Title Bar */}
        <div className="px-4 py-3 bg-black/60 border-b border-red-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-neutral-400 ml-2 hidden sm:inline">
              satya@developer-terminal: ~ (zsh / bash)
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>SHELL v3.5</span>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div className="px-4 py-2.5 bg-black/40 border-b border-white/[0.06] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-mono text-neutral-500 mr-1 shrink-0 uppercase">CHIPS:</span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-white/[0.04] hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-neutral-300 hover:text-white transition-all shrink-0 active:scale-95"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Screen / Output Body */}
        <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm h-72 sm:h-84 overflow-y-auto space-y-2 text-slate-300">
          {history.map((item, idx) => (
            <div key={idx} className="leading-relaxed">
              {item.type === 'sys' && (
                <div className="text-neutral-500 text-[11px] sm:text-xs">
                  # {item.text}
                </div>
              )}
              {item.type === 'user' && (
                <div className="text-red-400 font-bold">
                  {item.text}
                </div>
              )}
              {item.type === 'output' && (
                <pre className="text-neutral-200 whitespace-pre-wrap font-mono text-[11px] sm:text-xs pl-2 border-l border-red-500/30">
                  {item.text}
                </pre>
              )}
              {item.type === 'error' && (
                <div className="text-rose-400 pl-2 border-l border-rose-500/40">
                  {item.text}
                </div>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input Bar */}
        <div className="p-3 sm:p-4 bg-black/80 border-t border-red-500/20 flex items-center gap-2">
          <span className="text-red-500 font-mono text-xs sm:text-sm shrink-0 font-bold">
            satya@terminal:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'github', 'skills' or use TAB to autocomplete..."
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-white placeholder-neutral-600"
          />
          <button
            onClick={() => executeCommand(input)}
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white border border-red-500/40 transition-colors"
            title="Execute Command"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
