import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
            Education
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Academic foundation.
          </h2>
        </div>

        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Animated timeline spine */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#e2b96f] via-[#e2b96f]/40 to-transparent sm:left-3.5"
          />

          {portfolioData.education.map((edu) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-white/[0.08] bg-[#111116] p-6 sm:p-8"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#e2b96f] bg-[#09090b] sm:-left-[34px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#e2b96f]" />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#e2b96f]/25 bg-[#e2b96f]/10 px-3 py-1 font-mono text-xs text-[#f3d79b]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.shortName}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-zinc-50 sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-zinc-300">
                    {edu.degree}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3.5 py-2 font-mono text-sm font-semibold text-[#e2b96f]">
                    <Award className="h-4 w-4" />
                    <span>CGPA: {edu.cgpa}</span>
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{edu.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{edu.location}</span>
                </span>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Core Technical Focus
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-white/[0.08] bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
