import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, Plus, Search, Filter, Trash2, Edit3, ExternalLink, 
  CheckCircle2, Clock, X, Lock, Key, ShieldCheck, ArrowLeft, 
  Download, Upload, RefreshCw, Calendar, MapPin, DollarSign, 
  User, FileText, ChevronRight, AlertCircle, Award, Sparkles, Building
} from 'lucide-react';
import { sound } from '../utils/sound';

const STORAGE_KEY = 'satya_job_tracker_applications_v1';
const PIN_KEY = 'satya_tracker_auth_pin_v1';
const DEFAULT_PIN = '0608'; // Default PIN (from satyareddy0608@gmail.com)

const INITIAL_PARIS_APPLICATIONS = [
  {
    id: 'app-01',
    company: 'Mirakl',
    role: 'Alternance / Full Stack Developer',
    contract: 'Alternance',
    location: 'Paris (1er), France • Hybrid',
    status: 'Screening',
    appliedDate: '2026-11-20',
    followUpDate: '2026-12-05',
    salary: '€1,600 / month (Conventionné)',
    url: 'https://www.mirakl.com/careers',
    contact: 'Camille Dupont (Technical Recruiter)',
    notes: 'Strong match with Shopify and e-commerce multi-brand sync background from Zippee. Highlighted Celery, Redis, and React.'
  },
  {
    id: 'app-02',
    company: 'Doctolib',
    role: 'Backend Engineer (Python / Node.js)',
    contract: 'CDI',
    location: 'Levallois-Perret / Paris • Hybrid',
    status: 'Applied',
    appliedDate: '2026-11-24',
    followUpDate: '2026-12-08',
    salary: '€48,000 – €54,000 / year',
    url: 'https://careers.doctolib.fr',
    contact: 'Applied via Welcome to the Jungle',
    notes: 'Focus on sub-100ms API response times and Elasticsearch query optimization from Careers360.'
  },
  {
    id: 'app-03',
    company: 'Datadog',
    role: 'Cloud Platform & DevOps Intern / Alternant',
    contract: 'Stage',
    location: 'Paris (9e), France',
    status: 'Tech Interview',
    appliedDate: '2026-11-15',
    followUpDate: '2026-12-02',
    salary: '€1,750 / month',
    url: 'https://www.datadoghq.com/careers',
    contact: 'Alexandre Martin (Engineering Manager)',
    notes: 'Docker multi-stage builds, Kubernetes pod orchestration and GitHub Actions automated pipelines discussed.'
  },
  {
    id: 'app-04',
    company: 'Qonto',
    role: 'Software Engineer - Microservices',
    contract: 'CDI',
    location: 'Paris (9e), France',
    status: 'Applied',
    appliedDate: '2026-11-28',
    followUpDate: '2026-12-12',
    salary: '€50,000 / year',
    url: 'https://qonto.com/fr/careers',
    contact: 'LinkedIn Easy Apply + Cold InMail',
    notes: 'Mentioned ISEP Paris MSc and financial transaction COD reconciliation architecture.'
  }
];

const STATUS_CONFIG = {
  'Applied': { label: 'Applied', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  'Screening': { label: 'Screening / HR', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  'Tech Interview': { label: 'Tech Interview', color: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
  'Final Round': { label: 'Final Round', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  'Offer': { label: 'Offer Received', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  'Rejected': { label: 'Archived / Rejected', color: 'bg-neutral-800 text-neutral-400 border-neutral-700' }
};

const CONTRACT_TYPES = ['Alternance', 'Stage', 'CDI', 'Full-time', 'Contract'];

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
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase()) ||
      app.notes.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const matchesContract = contractFilter === 'ALL' || app.contract === contractFilter;

    return matchesSearch && matchesStatus && matchesContract;
  });

  // Calculate Metrics
  const totalApplied = applications.length;
  const inInterview = applications.filter(a => a.status === 'Tech Interview' || a.status === 'Final Round').length;
  const inScreening = applications.filter(a => a.status === 'Screening').length;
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

          {/* Lock Button */}
          <button
            onClick={handleLock}
            title="Lock Portal"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 border border-white/10 text-xs font-mono text-neutral-300 hover:text-red-400 transition-all"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lock</span>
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
          <div className="text-2xl sm:text-3xl font-black font-mono text-white text-glow-red">
            {totalApplied}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Total Applications
          </div>
        </div>

        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400">
            {inScreening}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Screening / HR Calls
          </div>
        </div>

        <div className="p-4 rounded-2xl cyber-glass border border-white/[0.08]">
          <div className="text-2xl sm:text-3xl font-black font-mono text-purple-400">
            {inInterview}
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
            Interviews Active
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
            placeholder="Search company, role title, or notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1">STATUS:</span>
          {['ALL', 'Applied', 'Screening', 'Tech Interview', 'Final Round', 'Offer', 'Rejected'].map((st) => (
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

                      {/* Location & Salary */}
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
    </div>
  );
}
