import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Instagram,
  Mail,
  Youtube,
} from 'lucide-react';
import { SITE_CONTENT } from '../data/projects';

export function Footer() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTENT.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto remains directly clickable
    }
  };

  return (
    <footer id="contact" className="bg-surface">
      <div
        data-anim-divider
        className="h-[2px] w-full bg-border origin-left"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col gap-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-mono-sm text-ink-muted uppercase">
            03 / CONTACT &amp; CHANNELS
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase text-balance">
            {SITE_CONTENT.footerHeadline}
          </h2>
        </div>

        {/* 2-Column Featured Action Cards: Direct Email + YouTube Channel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Direct Email (Mint primary accent with #09090B ink) */}
          <div
            data-cv-detect="CONTACT_INIT | 1.00"
            className="relative brutal-press-mint bg-mint hover:bg-mint-hover text-on-mint border-2 border-border rounded-none p-6 lg:p-7 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm font-bold uppercase tracking-wider text-on-mint">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>DIRECT EMAIL</span>
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? 'Email address copied to clipboard'
                    : `Copy ${SITE_CONTENT.email} to clipboard`
                }
                className="relative z-10 inline-flex items-center gap-1.5 bg-[#09090B] hover:bg-[#18181B] text-mint border border-[#09090B] px-2.5 py-1 font-mono text-mono-sm font-bold uppercase cursor-pointer transition-colors duration-120"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${SITE_CONTENT.email}`}
                className="after:absolute after:inset-0 font-mono text-mono-lg sm:text-headline-sm font-bold text-on-mint break-all underline-offset-4 hover:underline focus-visible:outline-offset-4"
              >
                {SITE_CONTENT.email}
              </a>
              <p className="font-body text-body-sm text-on-mint/85 m-0">
                Open for ML / Computer Vision internships, collaborations, and AI engineering roles.
              </p>
            </div>

            <div className="pt-4 border-t border-[#09090B]/25 flex items-center justify-between font-mono text-mono-sm font-bold uppercase text-on-mint">
              <span>Send Message</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? 'Email copied to clipboard.' : ''}
            </span>
          </div>

          {/* Card 2: YouTube Channel (Theme-aware high-contrast surface card) */}
          <a
            href={SITE_CONTENT.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Raffa Nugraha — YouTube Channel"
            title="Raffa Nugraha — YouTube"
            data-cv-detect="YOUTUBE_CH | 1.00"
            className="brutal-press bg-surface-muted hover:bg-canvas text-ink border-2 border-border rounded-none p-6 lg:p-7 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm font-bold uppercase tracking-wider text-ink">
                <span className="inline-flex items-center justify-center bg-[#09090B] text-mint border border-border-tag p-1">
                  <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
                <span>{SITE_CONTENT.youtubeLabel}</span>
              </span>

              <span className="bg-mint text-on-mint border border-[#09090B] px-2.5 py-1 font-mono text-mono-sm font-bold uppercase shrink-0">
                WATCH CHANNEL
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-headline text-headline-sm sm:text-headline-md text-ink text-balance">
                {SITE_CONTENT.youtubeTagline}
              </span>
              <p className="font-body text-body-sm text-ink-muted m-0">
                {SITE_CONTENT.youtubeDescription}
              </p>
            </div>

            <div className="pt-4 border-t border-border-subtle flex items-center justify-between font-mono text-mono-sm font-bold uppercase text-ink">
              <span>Explore Videos</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>
          </a>
        </div>

        {/* Secondary Links & Copyright Bar */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="font-mono text-mono-sm text-ink-muted">
            {SITE_CONTENT.copyrightLine}
          </span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={SITE_CONTENT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Raffa Nugraha — GitHub"
              title="Raffa Nugraha — GitHub"
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONTENT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Raffa Nugraha — LinkedIn"
              title="Raffa Nugraha — LinkedIn"
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Raffa Nugraha — Instagram"
              title="Raffa Nugraha — Instagram"
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONTENT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
              data-cv-detect="RESUME_PDF | 1.00"
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm font-bold text-ink hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Download Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
