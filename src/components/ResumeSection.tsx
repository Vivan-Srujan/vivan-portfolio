import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Eye, FileText, Printer, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS, TECHNICAL_SKILLS } from '../data/portfolioData';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewOpen]);

  const handleDownloadPlaceholder = () => {
    const resumeText = [
      PORTFOLIO_PROFILE.name,
      PORTFOLIO_PROFILE.role,
      PORTFOLIO_PROFILE.college,
      PORTFOLIO_PROFILE.graduationYearPlaceholder,
      '',
      'INTRODUCTION',
      PORTFOLIO_PROFILE.introduction,
      '',
      'TECHNICAL SKILLS',
      TECHNICAL_SKILLS.map((skill) => `- ${skill.name}`).join('\n'),
      '',
      'PROJECTS',
      PROJECTS.map(
        (project) => `- ${project.title} (${project.technologies.join(', ')}): ${project.summary}`
      ).join('\n'),
      '',
      'CONTACT PLACEHOLDERS',
      `Email: ${PORTFOLIO_PROFILE.contact.emailPlaceholder}`,
      `GitHub: ${PORTFOLIO_PROFILE.contact.githubHandlePlaceholder}`,
      `LinkedIn: ${PORTFOLIO_PROFILE.contact.linkedinHandlePlaceholder}`,
      '',
      'Note: Replace this placeholder download with your actual PDF resume file.',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vivan_Srujan_Resume_Placeholder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadStatus(
      'Placeholder resume outline downloaded. Replace the link with your actual PDF file when ready.'
    );
    setTimeout(() => setDownloadStatus(null), 5000);
  };

  return (
    <section id="resume" className="scroll-mt-20 border-b border-slate-800/70 bg-[#050811] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-800/90 bg-[#0B1222] p-7 sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </div>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Academic profile &amp; resume
            </h2>

            <p className="mt-3 text-base leading-relaxed text-slate-300">
              View a structured summary of my education, technical skills, and coursework projects, or download the resume file using the placeholder link below.
            </p>

            <p className="mt-3 text-xs text-slate-400">{PORTFOLIO_PROFILE.resume.note}</p>

            {downloadStatus && (
              <p role="status" className="mt-3 text-xs font-medium text-blue-300">
                {downloadStatus}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B16] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#101A30] whitespace-nowrap shrink-0"
            >
              <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPlaceholder}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF (Placeholder)</span>
            </button>
          </div>
        </motion.div>
      </div>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1222] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <p className="text-xs font-medium text-blue-400">Resume Preview (Placeholder)</p>
                <h3 id="resume-modal-title" className="mt-1 text-2xl font-semibold text-slate-50">
                  {PORTFOLIO_PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.college}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#070B16] text-slate-300 transition-colors duration-150 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Education
                </h4>
                <p className="mt-2 font-medium text-slate-100">
                  B.Tech in Artificial Intelligence and Machine Learning — {PORTFOLIO_PROFILE.college}
                </p>
                <p className="mt-1 text-slate-400">{PORTFOLIO_PROFILE.graduationYearPlaceholder}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Technical Skills
                </h4>
                <p className="mt-2 leading-relaxed text-slate-200">
                  {TECHNICAL_SKILLS.map((skill) => skill.name).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Projects
                </h4>
                <ul className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <li key={project.id} className="rounded-lg border border-slate-800/80 bg-[#070B16] p-3.5">
                      <p className="font-medium text-slate-100">
                        {project.title}{' '}
                        <span className="font-normal text-slate-400">
                          ({project.technologies.join(', ')})
                        </span>
                      </p>
                      <p className="mt-1 text-slate-300">{project.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Contact Placeholders
                </h4>
                <p className="mt-2 text-slate-300">
                  Email: {PORTFOLIO_PROFILE.contact.emailPlaceholder} · GitHub:{' '}
                  {PORTFOLIO_PROFILE.contact.githubHandlePlaceholder} · LinkedIn:{' '}
                  {PORTFOLIO_PROFILE.contact.linkedinHandlePlaceholder}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B16] px-4 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print View</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPlaceholder}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-500"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Placeholder</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
