import { motion } from 'framer-motion';
import { GraduationCap, Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left column: Section header + Highlights */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
              {portfolioData.about.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {portfolioData.about.heading}
            </h2>

            {/* Key Facts Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {portfolioData.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#111116] p-4 transition-colors hover:border-white/15"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-zinc-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Bio + Areas of interest */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-zinc-300">
              {portfolioData.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111116]/80 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                <Compass className="h-4 w-4 text-[#e2b96f]" />
                <span>Areas of Interest</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {portfolioData.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    <GraduationCap className="h-3 w-3 text-[#e2b96f]/80" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
