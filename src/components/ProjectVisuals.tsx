import { useState } from 'react';
import {
  Sparkles,
  Star,
  Bookmark,
  Sun,
  Moon,
  Shuffle,
  HeartHandshake,
  Calendar,
  Users,
  ShieldCheck,
  Wallet,
  FileCheck2,
  Hash,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

const cineMoodSamples = [
  {
    prompt: 'Uplifting Bollywood drama for a cozy weekend',
    language: 'Bollywood',
    genre: 'Drama',
    rating: '4.8',
  },
  {
    prompt: 'Atmospheric Korean mystery thriller with twists',
    language: 'Korean',
    genre: 'Thriller',
    rating: '4.9',
  },
  {
    prompt: 'Lighthearted feel-good watch with family',
    language: 'Family',
    genre: 'Comedy',
    rating: '4.7',
  },
];

function CineAIVisual() {
  const [lightMode, setLightMode] = useState(false);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [saved, setSaved] = useState(true);

  const sample = cineMoodSamples[sampleIdx];

  return (
    <div
      className={`relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors duration-300 ${
        lightMode
          ? 'border-zinc-300 bg-zinc-100 text-zinc-900'
          : 'border-white/10 bg-[#0d0d13] text-zinc-100'
      }`}
    >
      {/* Top chrome */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#e2b96f]/15 text-[#e2b96f]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-xs font-semibold">CineAI Discovery</p>
            <p
              className={`font-mono text-[10px] ${
                lightMode ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              Groq • Llama 3.3 70B
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLightMode((v) => !v)}
          aria-label="Toggle CineAI preview theme"
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
            lightMode
              ? 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-200'
              : 'border-white/10 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
          }`}
        >
          {lightMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Filter pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {['Mood-Based', 'Bollywood', 'Korean', 'Audience'].map((pill) => {
          const isMatched =
            pill === sample.language || pill === 'Mood-Based';
          return (
            <span
              key={pill}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                isMatched
                  ? 'bg-[#e2b96f] text-zinc-950'
                  : lightMode
                  ? 'border border-zinc-300 bg-white text-zinc-600'
                  : 'border border-white/10 bg-zinc-900 text-zinc-400'
              }`}
            >
              {pill}
            </span>
          );
        })}
      </div>

      {/* Conversational recommendation card */}
      <div
        className={`mt-4 rounded-xl border p-4 ${
          lightMode
            ? 'border-zinc-200 bg-white shadow-sm'
            : 'border-white/[0.08] bg-zinc-900/70'
        }`}
      >
        <p
          className={`font-mono text-[10px] uppercase tracking-wider ${
            lightMode ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          Prompt Intent
        </p>
        <p className="mt-1 text-xs font-medium leading-relaxed">
          &ldquo;{sample.prompt}&rdquo;
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e2b96f]">
              <Star className="h-3.5 w-3.5 fill-[#e2b96f]" />
              {sample.rating}
            </span>
            <span
              className={`font-mono text-[10px] ${
                lightMode ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {sample.genre} • {sample.language}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-label="Toggle watchlist preview"
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
              saved
                ? 'bg-[#e2b96f]/20 text-[#e2b96f]'
                : lightMode
                ? 'bg-zinc-100 text-zinc-600'
                : 'bg-zinc-800 text-zinc-400'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Watchlisted' : 'Watchlist'}</span>
          </button>
        </div>
      </div>

      {/* Surprise Me interactive button */}
      <div className="mt-4 flex items-center justify-between">
        <span
          className={`font-mono text-[10px] ${
            lightMode ? 'text-zinc-500' : 'text-zinc-500'
          }`}
        >
          Interactive UI preview
        </span>
        <button
          type="button"
          onClick={() => setSampleIdx((i) => (i + 1) % cineMoodSamples.length)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#e2b96f] px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Shuffle className="h-3 w-3" />
          <span>Surprise Me</span>
        </button>
      </div>
    </div>
  );
}

type SeraphimTab = 'initiatives' | 'events' | 'stories';

function SeraphimVisual() {
  const [tab, setTab] = useState<SeraphimTab>('initiatives');

  return (
    <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d1114] p-5 text-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
            <HeartHandshake className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold">Seraphim Portal</p>
            <p className="font-mono text-[10px] text-zinc-400">
              Auth • Registration • MERN
            </p>
          </div>
        </div>
        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          Member Portal
        </span>
      </div>

      {/* Tabs */}
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-white/[0.06] bg-zinc-950/70 p-1">
        {(
          [
            { id: 'initiatives', label: 'Initiatives' },
            { id: 'events', label: 'Events' },
            { id: 'stories', label: 'Stories' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
              tab === item.id
                ? 'bg-emerald-400/15 text-emerald-300'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4 space-y-2.5">
        {tab === 'initiatives' && (
          <>
            <div className="rounded-xl border border-white/[0.08] bg-zinc-900/70 p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-zinc-100">
                  Community Awareness Campaigns
                </p>
                <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  Donations
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-zinc-400">
                Supports social initiatives, transparent contribution flows, and club outreach.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-3">
                <p className="font-mono text-[10px] text-zinc-400">Auth Flow</p>
                <p className="mt-1 text-xs font-medium text-zinc-200">
                  User Authentication
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-3">
                <p className="font-mono text-[10px] text-zinc-400">Onboarding</p>
                <p className="mt-1 text-xs font-medium text-zinc-200">
                  Registration System
                </p>
              </div>
            </div>
          </>
        )}

        {tab === 'events' && (
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/70 p-4">
            <div className="flex items-center gap-2 text-emerald-300">
              <Calendar className="h-4 w-4" />
              <p className="text-xs font-semibold">Events &amp; Drives</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Dedicated event listings and participant registration built with React, Express.js, and MongoDB.
            </p>
          </div>
        )}

        {tab === 'stories' && (
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/70 p-4">
            <div className="flex items-center gap-2 text-emerald-300">
              <Users className="h-4 w-4" />
              <p className="text-xs font-semibold">Volunteer Stories</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Highlights member experiences and grassroots impact from social awareness campaigns.
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>Full-Stack Responsive UI</span>
        <span>MongoDB + Express</span>
      </div>
    </div>
  );
}

function CertiChainVisual() {
  const [verified, setVerified] = useState(true);

  return (
    <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e16] p-5 text-zinc-100">
      {/* Top wallet bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-400/15 text-indigo-300">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold">Certi-Chain Registry</p>
            <p className="font-mono text-[10px] text-zinc-400">
              Solidity • Ethers.js • IPFS
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-1 font-mono text-[10px] text-indigo-200">
          <Wallet className="h-3 w-3" />
          MetaMask
        </span>
      </div>

      {/* Credential card */}
      <div className="mt-4 rounded-xl border border-indigo-400/20 bg-gradient-to-br from-indigo-950/40 via-zinc-900/80 to-zinc-950 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">
              Academic Credential
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-100">
              Tamper-Proof Certificate
            </p>
          </div>
          <FileCheck2 className="h-5 w-5 text-indigo-300" />
        </div>

        {/* Hash block */}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-950/90 px-3 py-2 font-mono text-[10px] text-zinc-400">
          <Hash className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
          <span className="truncate">ipfs://Qm...credential-hash-verified</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
              verified
                ? 'bg-emerald-400/15 text-emerald-300'
                : 'bg-amber-400/15 text-amber-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                verified ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {verified ? 'Hash Verified On-Chain' : 'Awaiting Verification'}
          </span>

          <button
            type="button"
            onClick={() => setVerified((v) => !v)}
            className="rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-200 transition-colors hover:bg-indigo-500/25"
          >
            {verified ? 'Reset Check' : 'Verify Hash'}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>Issuance &amp; Verification Flows</span>
        <span>IPFS File Storage</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'cineai':
      return <CineAIVisual />;
    case 'seraphim':
      return <SeraphimVisual />;
    case 'certichain':
      return <CertiChainVisual />;
  }
}
