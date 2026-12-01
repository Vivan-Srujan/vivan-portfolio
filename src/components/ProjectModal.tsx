import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(project.projectUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1222] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800 bg-[#070D1B]">
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#050811]/85 text-slate-200 transition-colors duration-150 hover:bg-[#050811] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-[family-name:var(--font-mono)] text-blue-400 tabular-nums">
              Project {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.technologies.join(' · ')}</span>
          </div>

          <h3 id="project-modal-title" className="mt-2 text-2xl font-semibold text-slate-50">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.details}</p>

          <div className="mt-6 rounded-xl border border-slate-800 bg-[#070B16] p-4">
            <p className="text-xs font-medium text-blue-400">Placeholder Project URL</p>
            <p className="mt-1 break-all font-[family-name:var(--font-mono)] text-xs text-slate-300">
              {project.projectUrl}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Replace this placeholder link in <code className="text-slate-200">src/data/portfolioData.ts</code> with your live project or GitHub repository URL.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B16] px-4 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>Copied Placeholder</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy URL</span>
                </>
              )}
            </button>

            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <span>Open Placeholder Link</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
