import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2 } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

const HERO_FACTS = [
  { label: 'Program', value: 'B.Tech AI & ML' },
  { label: 'University', value: 'REVA University' },
  { label: 'Graduation', value: '[20XX]' },
  { label: 'Focus', value: 'Software & Web Projects' },
];

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/70 bg-[#050811]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_60%_at_70%_0%,rgba(37,99,235,0.14),transparent)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-blue-300/90">
              <span>{PORTFOLIO_PROFILE.college}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">Artificial Intelligence &amp; Machine Learning</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-blue-400 sm:text-xl">
              {PORTFOLIO_PROFILE.role}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {PORTFOLIO_PROFILE.introduction}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700/90 bg-[#0B1222] px-6 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#101A30] whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A1120] sm:min-h-[340px]">
              {!imageError ? (
                <>
                  <img
                    src={PORTFOLIO_PROFILE.heroImageUrl}
                    alt={PORTFOLIO_PROFILE.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover brightness-90 contrast-105 lg:h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-[#050811]/20 to-[#0B1426]/35"
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1222] via-[#09101E] to-[#050811] p-8 text-center">
                  <Code2 className="h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-200">{PORTFOLIO_PROFILE.name}</p>
                  <p className="text-xs text-slate-400">AI &amp; ML Engineering Portfolio</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-blue-300">Student Portfolio</p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  Software Development · Problem Solving · Web Applications
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs text-slate-400">{fact.label}</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-slate-100 tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
