import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Layout,
  Server,
  Database,
  Wrench,
  Monitor,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryIcons: Record<string, typeof Code> = {
  languages: Code,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  platforms: Monitor,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
              Technical Skills
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Tools &amp; technologies I build with.
            </h2>
          </div>

          {/* Interactive category filter */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f] ${
                selectedCategory === 'all'
                  ? 'bg-[#e2b96f] text-zinc-950'
                  : 'border border-white/10 bg-zinc-900/70 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              All
            </button>
            {portfolioData.skills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f] ${
                  selectedCategory === cat.id
                    ? 'bg-[#e2b96f] text-zinc-950'
                    : 'border border-white/10 bg-zinc-900/70 text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111116] p-6 transition-all hover:border-[#e2b96f]/35 hover:bg-[#14141b]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-[#e2b96f] transition-colors group-hover:border-[#e2b96f]/30">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {category.items.length}{' '}
                      {category.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.09] bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors group-hover:border-white/15"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
