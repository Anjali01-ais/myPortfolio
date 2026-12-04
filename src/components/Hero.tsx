import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Code2,
  Cpu,
  Terminal,
} from 'lucide-react';
import { portfolioData, isPlaceholderUrl } from '../data/portfolioData';

interface HeroProps {
  onPlaceholderClick: (fieldLabel: string) => void;
}

type CanvasMode = 'fullstack' | 'ai' | 'algorithms';

const modeDetails: Record<
  CanvasMode,
  {
    label: string;
    icon: typeof Code2;
    badge: string;
    file: string;
    lines: string[];
    nodes: { title: string; sub: string; accent: string }[];
  }
> = {
  fullstack: {
    label: 'Full-Stack',
    icon: Code2,
    badge: 'MERN + Vite + TypeScript',
    file: 'system.architecture.ts',
    lines: [
      'const stack = ["React", "Node.js", "Express", "MongoDB"];',
      'const ui = renderResponsive({ theme: "dark", speed: "fast" });',
      'await deployToVercel({ edge: true, status: "ready" });',
    ],
    nodes: [
      { title: 'Client Layer', sub: 'React + Tailwind + Vite', accent: 'text-[#e2b96f]' },
      { title: 'API & Auth', sub: 'Node.js + Express REST', accent: 'text-indigo-300' },
      { title: 'Persistence', sub: 'MongoDB + MySQL', accent: 'text-emerald-300' },
    ],
  },
  ai: {
    label: 'AI / LLM',
    icon: Sparkles,
    badge: 'Groq + Llama 3.3 70B',
    file: 'recommender.pipeline.ts',
    lines: [
      'const context = parseMoodAndLanguage({ mood, genre, lang });',
      'const response = await groq.chat({ model: "llama-3.3-70b" });',
      'return curateWatchlist(response, { filters: ["Bollywood", "Korean"] });',
    ],
    nodes: [
      { title: 'Intent Parser', sub: 'Mood, Genre & Audience', accent: 'text-[#e2b96f]' },
      { title: 'LLM Inference', sub: 'Groq Llama 3.3 70B', accent: 'text-indigo-300' },
      { title: 'Curated Output', sub: 'Watchlist & Star Ratings', accent: 'text-emerald-300' },
    ],
  },
  algorithms: {
    label: 'Problem Solving',
    icon: Cpu,
    badge: '900+ Solved • Knight • Pupil',
    file: 'solver.cpp',
    lines: [
      '// IIIT Lucknow • B.Tech IT • Competitive Programming',
      'vector<int> dp(n, INF); // C++ STL & Graph Optimization',
      'assert(complexity <= O(N * log(N)));',
    ],
    nodes: [
      { title: 'LeetCode', sub: 'Knight Rating', accent: 'text-[#e2b96f]' },
      { title: 'Codeforces', sub: 'Pupil Rating', accent: 'text-indigo-300' },
      { title: 'CodeChef', sub: '3-Star Rating', accent: 'text-emerald-300' },
    ],
  },
};

export function Hero({ onPlaceholderClick }: HeroProps) {
  const [mode, setMode] = useState<CanvasMode>('fullstack');
  const active = modeDetails[mode];

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onPlaceholderClick(label);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural background */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="bg-radial-glow pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{portfolioData.profile.availability}</span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-3 font-mono text-sm tracking-wide text-[#e2b96f]"
          >
            {portfolioData.hero.greeting}
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            {portfolioData.hero.headlineStart}{' '}
            <span className="font-serif text-[1.12em] font-normal italic bg-gradient-to-r from-[#f5deb0] via-[#e2b96f] to-[#a5b4fc] bg-clip-text text-transparent">
              {portfolioData.hero.headlineAccent}
            </span>{' '}
            <br className="hidden sm:inline" />
            {portfolioData.hero.headlineEnd}
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {portfolioData.hero.supportingText}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-[#e2b96f] px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-[#f3d79b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={portfolioData.profile.resumePath}
              download={portfolioData.profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-100 transition-all hover:border-[#e2b96f]/50 hover:bg-zinc-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
            >
              <Download className="h-4 w-4 text-[#e2b96f]" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
            >
              <Mail className="h-4 w-4 text-zinc-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social row & role subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(e, portfolioData.social.github, 'social.github')
                }
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-zinc-300 transition-all hover:border-[#e2b96f]/50 hover:text-[#e2b96f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(e, portfolioData.social.linkedin, 'social.linkedin')
                }
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-zinc-300 transition-all hover:border-[#e2b96f]/50 hover:text-[#e2b96f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />
            <p className="font-mono text-xs text-zinc-400">
              {portfolioData.profile.role}
            </p>
          </motion.div>
        </div>

        {/* Right interactive visual: custom SVG/CSS engineering & AI system canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-white/10 bg-[#101016]/90 p-5 shadow-2xl backdrop-blur-xl">
            {/* Subtle corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#e2b96f]/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-indigo-500/10 blur-3xl"
            />

            {/* Header bar */}
            <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-3.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#e2b96f]" />
                <span className="font-mono text-xs text-zinc-300">
                  {active.file}
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                {active.badge}
              </span>
            </div>

            {/* Interactive mode switcher */}
            <div
              role="tablist"
              aria-label="Engineering focus areas"
              className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.06] bg-zinc-950/70 p-1"
            >
              {(Object.keys(modeDetails) as CanvasMode[]).map((key) => {
                const ItemIcon = modeDetails[key].icon;
                const isSelected = mode === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setMode(key)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f] ${
                      isSelected
                        ? 'bg-zinc-800/95 text-[#e2b96f] shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <ItemIcon className="h-3.5 w-3.5" />
                    <span>{modeDetails[key].label}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom SVG Neural / Data-Flow Diagram */}
            <div className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0b0b10] p-4">
              <svg
                viewBox="0 0 360 112"
                className="h-24 w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e2b96f" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#e2b96f" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                {/* Connecting paths */}
                <path
                  d="M 52 56 C 100 56, 115 24, 180 24 C 245 24, 260 56, 308 56"
                  stroke="url(#flowGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 52 56 L 308 56"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 52 56 C 100 56, 115 88, 180 88 C 245 88, 260 56, 308 56"
                  stroke="url(#flowGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Animated pulse dot */}
                <motion.circle
                  key={mode}
                  r="3.5"
                  fill="#e2b96f"
                  initial={{ cx: 52, cy: 56, opacity: 0.4 }}
                  animate={{ cx: [52, 180, 308], cy: [56, 24, 56], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Nodes */}
                <circle cx="52" cy="56" r="14" fill="#14141c" stroke="#e2b96f" strokeOpacity="0.55" />
                <circle cx="52" cy="56" r="4" fill="#e2b96f" />

                <circle cx="180" cy="24" r="10" fill="#14141c" stroke="#818cf8" strokeOpacity="0.5" />
                <circle cx="180" cy="56" r="13" fill="#14141c" stroke="#f4f4f5" strokeOpacity="0.25" />
                <circle cx="180" cy="88" r="10" fill="#14141c" stroke="#34d399" strokeOpacity="0.45" />

                <circle cx="308" cy="56" r="14" fill="#14141c" stroke="#818cf8" strokeOpacity="0.6" />
                <circle cx="308" cy="56" r="4" fill="#818cf8" />
              </svg>

              {/* Node cards */}
              <div className="mt-2 grid grid-cols-3 gap-2">
                {active.nodes.map((node) => (
                  <div
                    key={node.title}
                    className="rounded-lg border border-white/[0.06] bg-zinc-900/60 p-2.5"
                  >
                    <p className={`text-[11px] font-semibold ${node.accent}`}>
                      {node.title}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-snug text-zinc-400">
                      {node.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Code snippet preview */}
            <div className="mt-4 rounded-xl border border-white/[0.06] bg-zinc-950/90 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300">
              {active.lines.map((line, idx) => (
                <div key={line} className="flex gap-3">
                  <span className="select-none text-zinc-600">{idx + 1}</span>
                  <span className="break-all">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
