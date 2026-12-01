import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-100 transition-colors duration-150 hover:text-blue-400"
          >
            {PORTFOLIO_PROFILE.name}
          </a>
          <p className="mt-1 text-xs text-slate-400">
            {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.college}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.contact.emailPlaceholder}`}
            aria-label="Email placeholder"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors duration-150 hover:text-blue-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={PORTFOLIO_PROFILE.contact.githubUrlPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile placeholder"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors duration-150 hover:text-blue-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PORTFOLIO_PROFILE.contact.linkedinUrlPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile placeholder"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors duration-150 hover:text-blue-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
