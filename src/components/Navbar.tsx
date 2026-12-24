import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../data/projects';
import { ThemeToggleButton } from './ThemeToggleButton';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-canvas border-b-2 border-border">
      {/* Top 3px Mint Scroll Progress Bar (scrubbed by GSAP ScrollTrigger) */}
      <div
        className="w-full h-[3px] bg-surface-muted border-b border-border-subtle overflow-hidden"
        aria-hidden="true"
      >
        <div
          id="scroll-progress-bar"
          className="h-full w-full origin-left scale-x-0 bg-mint will-change-transform"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, left: 0 })}
          className="font-mono text-mono-lg font-bold text-ink tracking-tight hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
        >
          {SITE_CONTENT.brand}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-mono-md text-ink hover:bg-mint hover:text-on-mint px-2 py-1 transition-colors duration-120"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggleButton />

          {SITE_CONTENT.resumeAvailable ? (
            <a
              href={SITE_CONTENT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cv-detect="RESUME_PDF | 1.00"
              className="brutal-press-mint inline-flex items-center justify-center gap-2 bg-mint hover:bg-mint-hover text-on-mint border-2 border-border rounded-none px-4 py-2 font-mono text-mono-md font-bold"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              onClick={(event) => event.preventDefault()}
              className="inline-flex items-center justify-center gap-2 bg-surface-muted text-ink-muted border-2 border-border rounded-none px-3 sm:px-4 py-2 font-mono text-mono-md font-bold cursor-not-allowed"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Resume (Soon)</span>
              <span className="sm:hidden">CV</span>
            </button>
          )}

          <button
            type="button"
            className="md:hidden brutal-press inline-flex items-center justify-center bg-surface text-ink border-2 border-border rounded-none p-2 min-w-10 min-h-10"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile"
          className="md:hidden bg-surface border-t-2 border-border px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-border-subtle">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 font-mono text-mono-md font-bold text-ink hover:bg-mint hover:text-on-mint px-2 transition-colors duration-120"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
