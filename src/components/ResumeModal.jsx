import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText, CheckCircle, Shield, Eye } from 'lucide-react';
import { sound } from '../utils/sound';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl h-[88vh] bg-[#0c0d12] border border-red-500/40 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-red-500/20 bg-black/40">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-wide font-display uppercase">
                    Budati Satya Narendra Reddy — Curriculum Vitae
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
                    <CheckCircle className="w-2.5 h-2.5" />
                    VERIFIED
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs font-mono text-neutral-400">
                  MSc Computer Science @ ISEP Paris • Full Stack & DevOps • 2+ Yrs Exp
                </p>
              </div>
            </div>

            {/* Action Controls */}
            <div className="flex items-center gap-2">
              <a
                href="/BSatya_Resume.pdf"
                download="BSatya_Resume.pdf"
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white border border-red-500/40 text-xs font-mono font-bold transition-all shadow-neon-red-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">DOWNLOAD PDF</span>
              </a>

              <a
                href="/BSatya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-300 border border-white/10 text-xs font-mono transition-all"
                title="Open in new window"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden md:inline">TAB</span>
              </a>

              <button
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-neutral-400 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 bg-[#16171e] relative p-1 sm:p-2 overflow-hidden">
            <iframe
              src="/BSatya_Resume.pdf#view=FitH&toolbar=1&navpanes=0"
              title="Official Resume PDF"
              className="w-full h-full rounded-xl border border-white/5 bg-white"
            />
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2.5 bg-black/50 border-t border-red-500/20 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-red-400">
                <Shield className="w-3 h-3" />
                Authenticated Candidate Profile
              </span>
              <span className="hidden sm:inline text-neutral-500">•</span>
              <span className="hidden sm:inline">Paris, France (Ivry-sur-Seine)</span>
            </div>
            <div className="flex items-center gap-3">
              <span>PDF 162 KB</span>
              <span>Available for Alternance / CDI</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
