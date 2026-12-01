import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="scroll-mt-20 border-b border-slate-800/70 bg-[#070B16] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">Projects</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Selected software and web projects
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Practical applications built to strengthen core web development, database, and programming skills.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const hasFailed = failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1222] transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#070D1B]">
                  {!hasFailed ? (
                    <>
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(project.id)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1222]/80 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F172A] via-[#0B1222] to-[#050811] p-6 text-center">
                      <FolderGit2 className="h-8 w-8 text-blue-400" aria-hidden="true" />
                      <span className="text-sm font-medium text-slate-200">{project.title}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-[family-name:var(--font-mono)] text-blue-400 tabular-nums">
                      {project.index}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.technologies.join(' · ')}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold text-slate-50 transition-colors duration-150 group-hover:text-blue-300">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600/90 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
                    >
                      <span>Project Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition-colors duration-150 hover:bg-slate-800/70 hover:text-white whitespace-nowrap shrink-0"
                    >
                      View Details
                    </button>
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
