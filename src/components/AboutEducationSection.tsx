import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function AboutEducationSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-slate-800/70 bg-[#070B16] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium text-blue-400">About</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Building a practical foundation in software and AI
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
              <p>{PORTFOLIO_PROFILE.introduction}</p>
              <p>{PORTFOLIO_PROFILE.aboutExtended}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-2xl border border-slate-800/90 bg-[#0B1222] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-950/40 text-blue-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-blue-400">Education</span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-slate-50">
                B.Tech in Artificial Intelligence and Machine Learning
              </h3>

              <p className="mt-2 text-base font-medium text-slate-300">
                {PORTFOLIO_PROFILE.college}
              </p>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Degree</dt>
                    <dd className="font-medium text-slate-200">Bachelor of Technology</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Specialization</dt>
                    <dd className="font-medium text-slate-200">AI &amp; Machine Learning</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Graduation Year</dt>
                    <dd className="font-[family-name:var(--font-mono)] text-xs font-medium text-blue-300 tabular-nums">
                      [Graduation Year Placeholder]
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
