import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import { portfolioData, isPlaceholderUrl } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectsProps {
  onPlaceholderClick: (fieldLabel: string) => void;
}

export function Projects({ onPlaceholderClick }: ProjectsProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    fieldPath: string
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onPlaceholderClick(fieldPath);
    }
  };

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
            Featured Projects
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Selected builds across AI, full-stack web, and Web3.
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Each project card includes an interactive preview representing its core product workflow.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {portfolioData.projects.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111116] p-6 transition-colors hover:border-white/15 sm:p-8 lg:p-10"
              >
                <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Visual mockup */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectVisual type={project.visualType} />
                  </div>

                  {/* Details */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-7 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#e2b96f]">
                          <Layers className="h-3.5 w-3.5" />
                          <span>
                            0{index + 1} / {project.category}
                          </span>
                        </span>

                        {project.highlight && (
                          <span className="rounded-full border border-[#e2b96f]/25 bg-[#e2b96f]/10 px-3 py-1 text-[11px] font-medium text-[#f3d79b]">
                            {project.highlight}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                        {project.title}{' '}
                        <span className="font-normal text-zinc-400">
                          &mdash; {project.tagline}
                        </span>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {project.description}
                      </p>

                      {/* Problem & Contribution */}
                      <div className="mt-5 grid gap-4 rounded-2xl border border-white/[0.06] bg-zinc-950/60 p-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            Problem It Solves
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                            {project.problemSolved}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            My Contribution
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                            {project.contribution}
                          </p>
                        </div>
                      </div>

                      {/* Key Features */}
                      <div className="mt-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          Key Features
                        </p>
                        <ul className="mt-2.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs text-zinc-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e2b96f]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tech stack + Action buttons */}
                    <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.githubUrl,
                              `projects[${index}].githubUrl`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) =>
                              handleLinkClick(
                                e,
                                project.liveUrl!,
                                `projects[${index}].liveUrl`
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#e2b96f] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#f3d79b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
