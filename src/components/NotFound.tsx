import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 text-zinc-100">
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
      <div aria-hidden="true" className="bg-radial-glow pointer-events-none absolute inset-0" />

      <div className="relative max-w-md rounded-3xl border border-white/10 bg-[#111116]/90 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-10">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e2b96f]/30 bg-[#e2b96f]/10 text-[#e2b96f]">
          <Compass className="h-6 w-6" />
        </span>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The page you are looking for does not exist or has been moved. Return to Anjali Singh&apos;s portfolio to explore projects and skills.
        </p>

        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e2b96f] px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#f3d79b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
