import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    sound.playAccess();
    setSubmitted(true);

    try {
      confetti({
        particleCount: 70,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#ef4444', '#dc2626', '#f87171', '#ffffff']
      });
    } catch (err) {
      // ignore
    }

    // Direct mailto link preparation
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:satyareddy0608@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 1200);
  };

  const copyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText('satyareddy0608@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-14 sm:py-24 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[320px] sm:h-[500px] bg-red-600/10 rounded-full blur-[110px] sm:blur-[170px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {t.contact.tag}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          {t.contact.title}<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
        <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl sm:rounded-3xl cyber-glass p-5 sm:p-12 border border-red-500/30 shadow-2xl relative overflow-hidden"
        >
          {/* Top direct contact pills */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-white/[0.08]">
            <button
              onClick={copyEmail}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center justify-between sm:justify-start gap-2.5 px-3.5 py-2 rounded-xl sm:rounded-full bg-white/[0.03] border border-white/[0.08] active:border-red-500/50 text-xs sm:text-sm font-mono text-neutral-300 hover:text-white transition-all group"
              title={t.contact.copyTooltip}
            >
              <div className="flex items-center gap-2 truncate">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span className="truncate">satyareddy0608@gmail.com</span>
              </div>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-neutral-500 group-hover:text-red-400 shrink-0" />
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 text-[11px] sm:text-xs font-mono text-neutral-400 px-1">
              <a href="tel:+33759054637" className="flex items-center gap-1.5 text-neutral-300 hover:text-red-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>+33 759054637</span>
              </a>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <span className="flex items-center gap-1.5 text-neutral-300">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>Ivry-sur-Seine (Paris), France</span>
              </span>
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 sm:py-12"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-500/10 border-2 border-red-500 mx-auto flex items-center justify-center text-red-500 mb-4 shadow-neon-red-sm">
                <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
                {t.contact.sentSuccess}
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm max-w-md mx-auto mb-6">
                {lang === 'FR'
                  ? `Merci ${formData.name}. Ouverture de votre messagerie pour transmettre votre message à satyareddy0608@gmail.com.`
                  : `Thank you, ${formData.name}. Opening your email client to dispatch the message directly to satyareddy0608@gmail.com.`}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full text-xs font-mono font-bold btn-cyber-secondary"
              >
                {lang === 'FR' ? 'ENVOYER UN AUTRE MESSAGE' : 'SEND ANOTHER MESSAGE'}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[10px] sm:text-xs font-mono font-bold text-neutral-400 uppercase mb-2">
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Marie Laurent"
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 text-sm font-mono text-white placeholder-neutral-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-mono font-bold text-neutral-400 uppercase mb-2">
                    {t.contact.emailLabel} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="marie.laurent@tech-company.fr"
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 text-sm font-mono text-white placeholder-neutral-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-mono font-bold text-neutral-400 uppercase mb-2">
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={lang === 'FR' ? 'Décrivez votre projet, opportunité d\'alternance ou contrat CDI...' : 'Describe your engineering role, project, or inquiry...'}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 text-sm font-mono text-white placeholder-neutral-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                onMouseEnter={() => sound.playHover()}
                className="w-full py-4 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold tracking-wider btn-cyber-primary shadow-neon-red flex items-center justify-center gap-2 group uppercase"
              >
                <span>{t.contact.submitBtn}</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
