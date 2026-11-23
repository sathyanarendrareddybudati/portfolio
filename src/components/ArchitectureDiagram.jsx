import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Zap, ArrowRight, ShieldCheck, Cpu, RefreshCw, MessageSquare, ShoppingCart, Search } from 'lucide-react';
import { sound } from '../utils/sound';

export default function ArchitectureDiagram({ projectType = 'ecommerce' }) {
  const [activeNode, setActiveNode] = useState(null);

  const ecommerceNodes = [
    {
      id: 'shopify',
      title: 'Shopify Storefronts',
      type: 'Ingress Source',
      metric: '10+ Brand Stores',
      latency: '<120ms',
      tech: 'Shopify Admin & Webhook API',
      description: 'Customer checkouts trigger real-time HTTP POST webhooks for orders, fulfillments, and cancellations.',
      icon: ShoppingCart,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-400'
    },
    {
      id: 'gateway',
      title: 'FastAPI Ingestion Gateway',
      type: 'API & Auth Layer',
      metric: '15+ REST APIs',
      latency: '<25ms',
      tech: 'FastAPI • Node.js • JWT RBAC',
      description: 'Validates HMAC signatures, performs idempotency checks, and routes payloads by brand scope.',
      icon: ShieldCheck,
      color: 'from-red-500/20 to-rose-500/10 border-red-500/40 text-red-400'
    },
    {
      id: 'queue',
      title: 'Redis Message Broker',
      type: 'Buffer & Backpressure',
      metric: 'Zero Dropped Messages',
      latency: '<4ms',
      tech: 'Redis 7.0 Cluster • Pub/Sub',
      description: 'Absorbs peak sale spikes, guarantees FIFO delivery, and supports retry queues with exponential backoff.',
      icon: Zap,
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/40 text-amber-400'
    },
    {
      id: 'workers',
      title: 'Celery Distributed Workers',
      type: 'Processing Engine',
      metric: '25K+ Daily Tasks',
      latency: '<80ms execution',
      tech: 'Celery • Python • Docker Containers',
      description: 'Asynchronous workers consume queue tasks, execute business rules, and trigger third-party WMS/TMS.',
      icon: Cpu,
      color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/40 text-cyan-400'
    },
    {
      id: 'egress',
      title: 'WhatsApp & WMS Dispatch',
      type: 'Egress Endpoints',
      metric: '+60% Response Rate',
      latency: '<150ms roundtrip',
      tech: 'WhatsApp Cloud API • Easyecomm • Loginext',
      description: 'Dispatches real-time delivery notifications and syncs order manifests with logistics providers.',
      icon: MessageSquare,
      color: 'from-purple-500/20 to-fuchsia-500/10 border-purple-500/40 text-purple-400'
    }
  ];

  const searchNodes = [
    {
      id: 'client',
      title: 'Client Web Application',
      type: 'Traffic Generator',
      metric: '100K+ Monthly Visits',
      latency: 'Instantaneous UI',
      tech: 'React.js • Tailwind CSS',
      description: 'Provides responsive faceted search filters, geo-location boundaries, and dynamic comparison widgets.',
      icon: Search,
      color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/40 text-blue-400'
    },
    {
      id: 'backend',
      title: 'Django REST & NestJS',
      type: 'Microservices Gateway',
      metric: '10K+ Daily Queries',
      latency: '<35ms',
      tech: 'Django REST • Nest.js • Node.js',
      description: 'Normalizes search criteria, validates schema parameters, and coordinates cache hits before DB lookup.',
      icon: Server,
      color: 'from-red-500/20 to-rose-500/10 border-red-500/40 text-red-400'
    },
    {
      id: 'elastic',
      title: 'Elasticsearch 8.x Cluster',
      type: 'Search & Indexing Engine',
      metric: '-45% Query Latency',
      latency: '<18ms search',
      tech: 'Elasticsearch • Geo-Queries • Tokenizers',
      description: 'Faceted text queries, radius geohash calculations, and multi-field boosting across 500+ schools.',
      icon: Zap,
      color: 'from-amber-500/20 to-yellow-500/10 border-amber-500/40 text-amber-400'
    },
    {
      id: 'persistence',
      title: 'MySQL & MongoDB Primary',
      type: 'Relational & Document DB',
      metric: '500+ Institution Profiles',
      latency: 'Sub-100ms response',
      tech: 'MySQL (Relational) • MongoDB (Profiles)',
      description: 'Maintains source-of-truth master records, relational audit trails, and unstructured syllabus schemas.',
      icon: Database,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-400'
    }
  ];

  const nodes = projectType === 'search' ? searchNodes : ecommerceNodes;

  return (
    <div className="w-full my-6 p-4 sm:p-6 rounded-2xl bg-black/60 border border-red-500/30 overflow-hidden shadow-2xl relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <h4 className="text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider">
            {projectType === 'search' ? 'Geospatial Search & Caching Pipeline' : 'Event-Driven E-Commerce & Webhook Architecture'}
          </h4>
        </div>
        <span className="text-[10px] font-mono text-neutral-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/10">
          Interactive: Tap any node to inspect telemetry
        </span>
      </div>

      {/* Architecture Flow Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative z-10 items-stretch">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = activeNode?.id === node.id;

          return (
            <React.Fragment key={node.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                onClick={() => {
                  sound.playClick();
                  setActiveNode(isSelected ? null : node);
                }}
                className={`cursor-pointer rounded-xl p-3.5 border transition-all flex flex-col justify-between relative bg-gradient-to-br ${node.color} ${
                  isSelected ? 'ring-2 ring-red-400 shadow-neon-red-sm' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400">
                      STEP {idx + 1}
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/40 text-neutral-300">
                      {node.latency}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-md bg-black/40 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <h5 className="text-xs font-bold text-white font-display leading-tight">
                      {node.title}
                    </h5>
                  </div>

                  <p className="text-[10px] text-neutral-300 font-mono line-clamp-2 mb-2">
                    {node.tech}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] font-mono">
                  <span className="text-neutral-400">{node.type}</span>
                  <span className="text-white font-semibold">{node.metric}</span>
                </div>
              </motion.div>

              {/* Arrow Connector between nodes on desktop */}
              {idx < nodes.length - 1 && (
                <div className="hidden md:flex items-center justify-center -mx-1 text-red-500/40">
                  <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Deep Dive Detail Box */}
      {activeNode && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 p-4 rounded-xl bg-black/70 border border-red-500/40 relative z-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-red-400 font-mono uppercase">
                NODE TELEMETRY: {activeNode.title}
              </span>
              <span className="text-[10px] font-mono text-neutral-400">({activeNode.type})</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Verified Metric: {activeNode.metric}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans mb-2">
            {activeNode.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-neutral-400">
            <span className="text-neutral-500">Tech Stack:</span>
            <span className="text-white">{activeNode.tech}</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-500">Target Latency:</span>
            <span className="text-red-400">{activeNode.latency}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
