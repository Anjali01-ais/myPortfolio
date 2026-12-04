import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Code2, Award } from 'lucide-react';
import { portfolioData, type AchievementItem } from '../data/portfolioData';

function AnimatedCounter({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

const categoryFilters = [
  'All',
  'Competitive Programming',
  'Hackathons',
  'Scholarship',
] as const;

const categoryIcon: Record<AchievementItem['category'], typeof Trophy> = {
  'Competitive Programming': Code2,
  Hackathons: Trophy,
  Scholarship: Award,
};

export function Achievements() {
  const [filter, setFilter] = useState<(typeof categoryFilters)[number]>('All');

  const items =
    filter === 'All'
      ? portfolioData.achievements
      : portfolioData.achievements.filter((a) => a.category === filter);

  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
              Achievements &amp; Competitive Programming
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Problem solving, hackathons &amp; recognitions.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter achievements"
            className="flex flex-wrap gap-1.5"
          >
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f] ${
                  filter === cat
                    ? 'bg-[#e2b96f] text-zinc-950'
                    : 'border border-white/10 bg-zinc-900/70 text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = categoryIcon[item.category];
            const isHeroMetric =
              item.id === 'problems-solved' || item.id === 'hackvega';

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all ${
                  isHeroMetric
                    ? 'border-[#e2b96f]/25 bg-gradient-to-br from-[#161411] via-[#111116] to-[#111116] hover:border-[#e2b96f]/50'
                    : 'border-white/[0.08] bg-[#111116] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {item.category}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/90 text-[#e2b96f]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-2xl font-extrabold tracking-tight text-zinc-50 sm:text-3xl">
                    {item.id === 'problems-solved' && item.numericTarget ? (
                      <AnimatedCounter
                        target={item.numericTarget}
                        suffix={item.numericSuffix}
                      />
                    ) : item.id === 'hackvega' && item.numericTarget ? (
                      <>
                        <AnimatedCounter
                          target={item.numericTarget}
                          suffix={item.numericSuffix}
                        />{' '}
                        Rank
                      </>
                    ) : item.id === 'goldman-sachs' && item.numericTarget ? (
                      <>
                        Top{' '}
                        <AnimatedCounter
                          target={item.numericTarget}
                          suffix={item.numericSuffix}
                        />
                      </>
                    ) : (
                      item.metric
                    )}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-zinc-200">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{item.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
