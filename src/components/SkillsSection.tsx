import { useState } from 'react';
import { motion } from 'motion/react';
import { TECHNICAL_SKILLS, type SkillCategory } from '../data/portfolioData';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'web-data', label: 'Web & SQL' },
  { id: 'tools', label: 'Version Control' },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="scroll-mt-20 border-b border-slate-800/70 bg-[#050811] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-blue-400">Technical Skills</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Core languages, web technologies, and tools
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1222] p-1 self-start sm:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill, idx) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-xl border border-slate-800/90 bg-[#0B1222] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:bg-[#0E172B]"
            >
              <p className="text-xs text-slate-400">{skill.categoryLabel}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-50 transition-colors duration-150 group-hover:text-blue-300">
                {skill.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{skill.summary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
