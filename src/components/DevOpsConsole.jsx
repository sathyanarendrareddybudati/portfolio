import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles, Send, CornerDownLeft, Play, Globe } from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function DevOpsConsole({ onResumeOpen }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const [history, setHistory] = useState([
    { type: 'sys', text: 'SATYA_OS v3.2 (x86_64-apple-darwin-paris)' },
    { type: 'sys', text: 'Cloud Node: Paris (FR) • Type a command or tap a quick chip below.' },
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const quickCommands = ['deploy', 'docker ps', 'status', 'skills', 'projects', 'resume', 'lang', 'clear'];

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    sound.playClick();
    const newHistory = [...history, { type: 'user', text: `satya@cloud-ops:~$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `AVAILABLE COMMANDS:
  • whoami     - Display candidate credentials & Paris mobility
  • status     - Real-time cloud infrastructure telemetry
  • skills     - Full technology stack by architecture layer
  • projects   - Showcase of verified production case studies
  • exp        - Career timeline (Zippee, Careers360, ISEP Paris)
  • docker ps  - List running containerized microservices
  • deploy     - Run automated CI/CD pipeline simulation
  • resume     - Open in-browser PDF curriculum vitae
  • lang       - Toggle between English and French
  • contact    - Direct communication channels (Paris, FR)
  • clear      - Clear terminal console screen`
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `CANDIDATE DOSSIER:
• Name:      Budati Satya Narendra Reddy
• Education: Master of Science in Computer Science @ ISEP Paris (2025–2027)
• Bachelor:  B.Tech in Computer Science @ Lovely Professional University (2019–2023)
• Roles:     Full Stack Developer • Backend Engineer • DevOps & Cloud Architect
• Mobility:  Ivry-sur-Seine (Paris Area), France • Open for Alternance / Stage / CDI`
        });
        break;

      case 'status':
        newHistory.push({
          type: 'output',
          text: `CLOUD INFRASTRUCTURE TELEMETRY:
• Host Node:        Netlify Global Edge (Paris Region)
• Primary Cluster:  AWS ECS / Kubernetes (prod-k8s-paris)
• API Response:     14ms (P99 < 85ms)
• Service Uptime:   99.9% (Continuous Monitoring)
• Active Database:  Redis 7.0 + Elasticsearch 8.x + PostgreSQL
• Webhook Pipeline: Celery Distributed Workers Active`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `ENGINEERING STACK:
• FRONTEND:   React.js, JavaScript, Tailwind CSS, Framer Motion, HTML5/CSS3
• BACKEND:    Python, Django, Django REST, FastAPI, Node.js, Nest.js
• DEVOPS:     Docker, Kubernetes, GitHub Actions CI/CD, AWS (S3, Lambda, ECS)
• DATA & DB:  PostgreSQL, MySQL, MongoDB, Elasticsearch, Redis 7.0, Celery`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `VERIFIED PRODUCTION PROJECTS:
[01] E-Commerce Sync Engine (Zippee)      - -35% latency, 10+ brands, Shopify & WMS
[02] Real-Time WhatsApp Webhooks (Zippee)  - +60% response rate, COD payout reconciliation
[03] School Discovery Engine (Careers360) - Elasticsearch cluster, -45% query latency
[04] High-Throughput Microservice (C360)  - NestJS/Mongo, sub-100ms, 10K+ req/day
[05] Merchant Dashboard & RBAC (Zippee)   - 15+ REST APIs, JWT Auth, 20+ operators
[06] Cloud CI/CD & Kubernetes             - Rolling deployments, -50% downtime`
        });
        break;

      case 'exp':
        newHistory.push({
          type: 'output',
          text: `CAREER TIMELINE:
• Full Stack Developer @ Zippee (Jul 2023 – Jul 2025)
  - E-commerce Shopify integrations, WhatsApp real-time webhooks, Docker/K8s CI/CD
• Backend Developer Intern @ Careers360 (Dec 2022 – Jun 2023)
  - Django REST, NestJS, Elasticsearch search acceleration, MySQL queries`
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
          text: `[GITHUB ACTIONS] Triggered deploy to production...
> Running pytest & linter suite... [PASSED 48/48 tests]
> Multi-stage Docker build: ghcr.io/satya/cloud-core:latest...
> Pushing container image to AWS ECR... [SUCCESS]
> Rolling update on Kubernetes cluster (prod-k8s-paris)...
> Pods healthy: 6/6 | Service Availability: 99.9%
DEVOPS DEPLOYMENT SUCCESSFUL IN 1.84s!`
        });
        sound.playAccess();
        break;

      case 'lang':
      case 'fr':
      case 'en':
        toggleLanguage();
        newHistory.push({
          type: 'output',
          text: `Language toggled to: ${lang === 'EN' ? 'FRANÇAIS' : 'ENGLISH'}`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `CONTACT CHANNELS:
• EMAIL:    satyareddy0608@gmail.com
• PHONE:    +33 759054637
• LOCATION: Ivry-sur-Seine (Paris Area), France
• LINKEDIN: linkedin.com/in/satyanarendra-reddy-b505aa192/
• GITHUB:   github.com/sathyanarendrareddybudati`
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
          text: 'Opening verified curriculum vitae: BSatya_Resume.pdf ...'
        });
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
          {t.console.tag}
        </p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase inline-block relative">
          {t.console.title}<span className="text-red-500">.</span>
        </h2>
        <p className="text-neutral-400 text-xs sm:text-sm mt-2 font-mono">
          {t.console.subtitle}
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
              satya@paris-cloud-node: ~ (zsh)
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>INTERACTIVE CLI</span>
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
        <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm h-72 sm:h-80 overflow-y-auto space-y-2 text-slate-300">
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
            satya@cloud-ops:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or tap a chip above..."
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
