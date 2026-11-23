import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, GitBranch, Star, GitFork, ExternalLink, RefreshCw, 
  Search, ShieldAlert, Sparkles, Activity, Clock, Layers 
} from 'lucide-react';
import { sound } from '../utils/sound';
import { useLanguage } from '../context/LanguageContext';

// Verified fallback repository data if rate-limited or offline
const FALLBACK_REPOS = [
  {
    name: 'portfolio',
    description: 'Modern developer identity platform with React, Vite, Tailwind CSS, Web Audio synthesizer, and live GitHub telemetry.',
    language: 'JavaScript',
    stars: 1,
    forks: 0,
    updated_at: '2026-11-23T02:20:00Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/portfolio'
  },
  {
    name: 'CampaignOS',
    description: 'Comprehensive digital campaign management architecture with multi-channel analytics and automated workflow queues.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updated_at: '2026-11-20T11:25:31Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/CampaignOS'
  },
  {
    name: 'zookeeper-like-system',
    description: 'Distributed consensus and coordination service replica implementing leader election, heartbeat monitors, and state replication.',
    language: 'Python',
    stars: 1,
    forks: 0,
    updated_at: '2026-10-20T14:23:20Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/zookeeper-like-system'
  },
  {
    name: 'cricket-sentiment-analysis',
    description: 'Natural language processing pipeline classifying social commentary and match sentiment using Python and ML libraries.',
    language: 'Python',
    stars: 0,
    forks: 0,
    updated_at: '2026-06-08T18:22:31Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/cricket-sentiment-analysis'
  },
  {
    name: 'pinterest_backend',
    description: 'Scalable REST API backend replica featuring image ingestion, user board mappings, and relational database migrations.',
    language: 'Python',
    stars: 1,
    forks: 0,
    updated_at: '2026-06-03T00:47:24Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/pinterest_backend'
  },
  {
    name: 'dsa-lab',
    description: 'Algorithmic problem solutions in Python covering graph traversal, dynamic programming, heaps, and tree structures.',
    language: 'Python',
    stars: 0,
    forks: 1,
    updated_at: '2026-05-29T19:27:28Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/dsa-lab'
  },
  {
    name: 'onride-rentals',
    description: 'Vehicle rental booking platform built with Java, Spring, and relational database management system schemas.',
    language: 'Java',
    stars: 1,
    forks: 1,
    updated_at: '2026-01-19T13:41:38Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/onride-rentals'
  },
  {
    name: 'pokeman',
    description: 'Interactive web-based application utilizing asynchronous API fetches, character rendering, and responsive state handlers.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updated_at: '2026-07-25T03:39:11Z',
    html_url: 'https://github.com/sathyanarendrareddybudati/pokeman'
  }
];

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Java: '#b07219',
  PHP: '#4F5D95',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Default: '#ef4444'
};

export default function GitHubActivity() {
  const { lang } = useLanguage();
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterLang, setFilterLang] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCached, setIsCached] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchGitHubData() {
      const CACHE_KEY = 'satya_github_cache_v1';
      const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { timestamp, profileData, reposData, eventsData } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            if (isMounted) {
              setProfile(profileData);
              setRepos(reposData && reposData.length > 0 ? reposData : FALLBACK_REPOS);
              setEvents(eventsData || []);
              setIsCached(true);
              setLoading(false);
            }
            return;
          }
        }
      } catch (err) {
        // ignore cache errors
      }

      try {
        setLoading(true);
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch('https://api.github.com/users/sathyanarendrareddybudati'),
          fetch('https://api.github.com/users/sathyanarendrareddybudati/repos?sort=updated&per_page=12'),
          fetch('https://api.github.com/users/sathyanarendrareddybudati/events/public?per_page=6')
        ]);

        let profileData = null;
        let reposData = FALLBACK_REPOS;
        let eventsData = [];

        if (userRes.ok) {
          profileData = await userRes.json();
        }

        if (reposRes.ok) {
          const fetchedRepos = await reposRes.json();
          if (Array.isArray(fetchedRepos) && fetchedRepos.length > 0) {
            reposData = fetchedRepos.map((r) => ({
              name: r.name,
              description: r.description || 'Public repository by Satya Narendra Reddy',
              language: r.language || 'Code',
              stars: r.stargazers_count,
              forks: r.forks_count,
              updated_at: r.updated_at,
              html_url: r.html_url
            }));
          }
        }

        if (eventsRes.ok) {
          const fetchedEvents = await eventsRes.json();
          if (Array.isArray(fetchedEvents)) {
            eventsData = fetchedEvents.slice(0, 5);
          }
        }

        if (isMounted) {
          setProfile(profileData);
          setRepos(reposData);
          setEvents(eventsData);
          setIsCached(false);
          setLoading(false);
        }

        // Write to cache
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              profileData,
              reposData,
              eventsData
            })
          );
        } catch {
          // ignore
        }
      } catch (err) {
        if (isMounted) {
          setRepos(FALLBACK_REPOS);
          setIsCached(true);
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => {
      isMounted = false;
    };
  }, []);

  const availableLanguages = ['ALL', ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean)))];

  const filteredRepos = repos.filter((r) => {
    const matchesLang = filterLang === 'ALL' || r.language === filterLang;
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLang && matchesSearch;
  });

  const totalStars = repos.reduce((acc, curr) => acc + (curr.stars || 0), 0);
  const totalForks = repos.reduce((acc, curr) => acc + (curr.forks || 0), 0);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    const d = new Date(dateStr);
    return d.toLocaleDateString(lang === 'FR' ? 'fr-FR' : 'en-US', {
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <section id="github" className="relative py-14 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[800px] h-[340px] sm:h-[500px] bg-red-600/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 relative z-10 px-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-red-500 uppercase mb-2"
        >
          {lang === 'FR' ? 'TÉLÉMÉTRIE OPEN SOURCE' : 'LIVE DEVELOPER TELEMETRY'}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white uppercase inline-block relative"
        >
          GITHUB ACTIVITY<span className="text-red-500">.</span>
          <span className="block w-16 sm:w-20 h-1 bg-gradient-to-r from-red-600 to-rose-400 mx-auto mt-2 sm:mt-3 rounded-full shadow-neon-red-sm" />
        </motion.h2>
        <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto">
          {lang === 'FR'
            ? 'Données publiques extraites en direct de l\'API GitHub : dépôts, statistiques de code et historique de commits récents.'
            : 'Live public telemetry retrieved from the GitHub REST API: repositories, programming languages, and recent commit updates.'}
        </p>
      </div>

      {/* GitHub Profile Stat Header Card */}
      <div className="max-w-5xl mx-auto mb-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl sm:rounded-3xl cyber-glass p-5 sm:p-7 border border-red-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Left: User Avatar & Handle */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative">
              <img
                src={profile?.avatar_url || 'https://avatars.githubusercontent.com/u/88229195?v=4'}
                alt="GitHub Avatar"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-red-500/50 object-cover shadow-neon-red-sm"
              />
              <div className="absolute -bottom-1 -right-1 p-1 rounded-lg bg-black border border-white/20 text-white">
                <Github className="w-3.5 h-3.5 text-red-400" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold font-display text-white tracking-wide">
                  sathyanarendrareddybudati
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-400 mt-0.5">
                Full Stack & DevOps • ISEP Paris CS Master's
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px] font-mono text-neutral-400">
                <a
                  href="https://github.com/sathyanarendrareddybudati"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors"
                >
                  <span>{lang === 'FR' ? 'Voir sur GitHub' : 'View Profile'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {isCached && (
                  <span className="text-[10px] text-neutral-500 font-mono">
                    (Cache active)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Key Telemetry Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
            <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-center min-w-[90px]">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white text-glow-red">
                {profile?.public_repos || 47}
              </div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                {lang === 'FR' ? 'DÉPÔTS' : 'REPOSITORIES'}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-center min-w-[90px]">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                {totalStars || 4}
              </div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                STARS
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-center min-w-[90px]">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                {totalForks || 2}
              </div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                FORKS
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-center min-w-[90px]">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                {profile?.followers !== undefined ? profile.followers : 2}
              </div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                FOLLOWERS
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search and Language Filters */}
      <div className="max-w-5xl mx-auto mb-6 relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'FR' ? 'Rechercher un dépôt public...' : 'Filter public repositories...'}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Language Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {availableLanguages.map((lng) => (
            <button
              key={lng}
              onClick={() => {
                sound.playClick();
                setFilterLang(lng);
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all shrink-0 ${
                filterLang === lng
                  ? 'bg-red-500 text-white shadow-neon-red-sm border border-red-400'
                  : 'bg-white/[0.04] text-neutral-400 border border-white/[0.08] hover:text-white'
              }`}
            >
              {lng}
            </button>
          ))}
        </div>
      </div>

      {/* Repositories Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        <AnimatePresence>
          {filteredRepos.map((repo, idx) => {
            const langColor = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.Default;

            return (
              <motion.a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="group p-5 rounded-2xl cyber-glass border border-white/[0.08] hover:border-red-500/50 hover:shadow-neon-red transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 truncate">
                      <GitBranch className="w-4 h-4 text-red-500 shrink-0" />
                      <h4 className="text-sm font-bold font-mono text-white group-hover:text-red-400 transition-colors truncate">
                        {repo.name}
                      </h4>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-red-400 shrink-0 transition-colors" />
                  </div>

                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4 font-sans">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[10px] font-mono text-neutral-400">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: langColor }}
                    />
                    <span>{repo.language}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400" />
                      <span>{repo.stars}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-neutral-400" />
                      <span>{repo.forks}</span>
                    </span>
                    <span className="hidden sm:inline text-neutral-500">
                      {formatDate(repo.updated_at)}
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredRepos.length === 0 && (
        <div className="text-center py-12 max-w-md mx-auto text-neutral-400 font-mono text-xs">
          No public repositories matching your filter.
        </div>
      )}

      {/* Recent Commit Activity Strip */}
      {events && events.length > 0 && (
        <div className="max-w-5xl mx-auto mt-8 p-4 rounded-2xl bg-black/40 border border-white/[0.06] relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-4 h-4 text-red-500" />
            <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              {lang === 'FR' ? 'HISTORIQUE D\'ACTIVITÉ EN DIRECT' : 'LIVE RECENT ACTIVITY STREAM'}
            </h5>
          </div>

          <div className="space-y-2">
            {events.map((ev, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-[11px] font-mono text-neutral-400 py-1 border-b border-white/[0.04] last:border-none"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="text-red-400 font-bold">[{ev.type.replace('Event', '')}]</span>
                  <span className="text-slate-300 truncate">{ev.repo?.name}</span>
                </div>
                <span className="text-neutral-500 text-[10px] shrink-0 ml-2">
                  {formatDate(ev.created_at)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
