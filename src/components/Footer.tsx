import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONTENT } from '../data/projects';

export function Footer() {
  return (
    <footer id="contact" className="bg-surface">
      <div
        data-anim-divider
        className="h-[2px] w-full bg-ink origin-left"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-ink-muted uppercase">
              03 / CONTACT
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase text-balance">
              {SITE_CONTENT.footerHeadline}
            </h2>
          </div>

          <a
            href={`mailto:${SITE_CONTENT.email}`}
            data-cv-detect="CONTACT_INIT | 1.00"
            className="brutal-press inline-flex items-center justify-center gap-2.5 bg-mint hover:bg-mint-hover text-ink border-2 border-ink rounded-none px-6 py-4 font-mono text-mono-lg font-bold self-start lg:self-auto"
          >
            <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONTENT.email}</span>
          </a>
        </div>

        <div className="pt-8 border-t border-grid-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="font-mono text-mono-sm text-ink-muted">
            {SITE_CONTENT.copyrightLine}
          </span>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE_CONTENT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-ink px-2 py-1 transition-colors duration-120"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONTENT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-ink px-2 py-1 transition-colors duration-120"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {SITE_CONTENT.resumeAvailable ? (
              <a
                href={SITE_CONTENT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-ink px-2 py-1 transition-colors duration-120"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex items-center gap-1 font-mono text-mono-sm font-bold text-ink-muted px-2 py-1 select-none"
              >
                <span>Resume (Soon)</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
