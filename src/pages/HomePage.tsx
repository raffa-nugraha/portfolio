import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProjectCard } from '../components/ProjectCard';
import { TechMarquee } from '../components/TechMarquee';
import { PROJECTS, SITE_CONTENT } from '../data/projects';
import { useScrollProgressBar } from '../hooks/useScrollProgressBar';
import {
  gsap,
  MOTION_SAFE_QUERY,
  ScrollTrigger,
  SHARP_EASE,
  SNAP_EASE,
} from '../lib/gsap';

const DESKTOP_DECK_QUERY = `(min-width: 1024px) and ${MOTION_SAFE_QUERY}`;

const DECK_STICKY_OFFSETS = [
  'lg:sticky lg:top-[96px] lg:z-[10]',
  'lg:sticky lg:top-[120px] lg:z-[20]',
  'lg:sticky lg:top-[144px] lg:z-[30]',
  'lg:sticky lg:top-[168px] lg:z-[40]',
] as const;

const DECK_TOP_PX = [96, 120, 144, 168] as const;

interface HomePageProps {
  readonly heroReady?: boolean;
}

export function HomePage({ heroReady = true }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useScrollProgressBar('home');

  useEffect(() => {
    document.title = 'Raffa Nugraha — Machine Learning & Full-Stack AI Engineer';
  }, []);

  // 1. Hero Entrance Sequence — synced with BootPreloader shutter split
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add(
      MOTION_SAFE_QUERY,
      () => {
        const heroTargets = [
          '[data-hero-badge]',
          '[data-hero-title]',
          '[data-hero-subtitle]',
          '[data-hero-bio]',
          '[data-hero-cta]',
          '[data-hero-spec]',
        ];

        // Hold Hero elements cleanly staged behind the closed shutter until split begins
        if (!heroReady) {
          gsap.set(heroTargets, { opacity: 0 });
          return;
        }

        const heroTl = gsap.timeline({
          defaults: { ease: SHARP_EASE, clearProps: 'transform,opacity' },
        });

        heroTl
          .fromTo(
            '[data-hero-badge]',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.32 },
          )
          .fromTo(
            '[data-hero-title]',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42 },
            '-=0.18',
          )
          .fromTo(
            '[data-hero-subtitle]',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.36, ease: SNAP_EASE },
            '-=0.24',
          )
          .fromTo(
            '[data-hero-bio]',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.34, ease: SNAP_EASE },
            '-=0.22',
          )
          .fromTo(
            '[data-hero-cta]',
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.32,
              stagger: 0.06,
              ease: SNAP_EASE,
            },
            '-=0.2',
          )
          .fromTo(
            '[data-hero-spec]',
            { x: 20, y: 12, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.46, ease: SHARP_EASE },
            0.14,
          );
      },
      page,
    );

    return () => {
      mm.revert();
    };
  }, [heroReady]);

  // 2. Scroll-triggered Dividers, Cards, Capabilities, and Desktop Sticky Deck
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add(
      MOTION_SAFE_QUERY,
      () => {
        // Major 2px Horizontal Section Divider Line Draws
        const dividers = gsap.utils.toArray<HTMLElement>(
          '[data-anim-divider]',
          page,
        );
        dividers.forEach((divider) => {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.55,
              ease: SHARP_EASE,
              transformOrigin: 'left center',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: divider,
                start: 'top 90%',
                once: true,
              },
            },
          );
        });

        // 3. Staggered Snap-In Project Cards (once: true, isolated from hover & deck transforms)
        const projectCards = gsap.utils.toArray<HTMLElement>(
          '[data-anim="project-card"]',
          page,
        );
        if (projectCards.length > 0) {
          gsap.set(projectCards, { y: 28, opacity: 0 });
          ScrollTrigger.batch(projectCards, {
            start: 'top 88%',
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.44,
                stagger: 0.08,
                ease: SNAP_EASE,
                clearProps: 'transform,opacity',
                overwrite: true,
              });
            },
          });
        }

        // 4. Staggered Snap-In Capabilities Columns (once: true)
        const capabilityCols = gsap.utils.toArray<HTMLElement>(
          '[data-anim="capability-col"]',
          page,
        );
        if (capabilityCols.length > 0) {
          gsap.set(capabilityCols, { y: 28, opacity: 0 });
          ScrollTrigger.batch(capabilityCols, {
            start: 'top 88%',
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.42,
                stagger: 0.09,
                ease: SNAP_EASE,
                clearProps: 'transform,opacity',
                overwrite: true,
              });
            },
          });
        }

        return () => {
          gsap.killTweensOf([...projectCards, ...capabilityCols]);
        };
      },
      page,
    );

    // 5. Desktop Sticky Stacked Card Deck Depth Scrub (Cards 1..3 scale down & dim as next card slides over)
    mm.add(
      DESKTOP_DECK_QUERY,
      () => {
        const deckSlots = gsap.utils.toArray<HTMLElement>(
          '[data-deck-slot]',
          page,
        );

        for (let i = 0; i < deckSlots.length - 1; i++) {
          const currentSlot = deckSlots[i];
          const nextSlot = deckSlots[i + 1];
          if (!currentSlot || !nextSlot) continue;

          const deckCard = currentSlot.querySelector<HTMLElement>('[data-deck-card]');
          const dimOverlay = currentSlot.querySelector<HTMLElement>('[data-deck-dim]');
          if (!deckCard) continue;

          const nextStickyTop = DECK_TOP_PX[i + 1] ?? 168;

          const deckTl = gsap.timeline({
            scrollTrigger: {
              trigger: nextSlot,
              start: 'top 88%',
              end: `top ${nextStickyTop}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          deckTl.to(
            deckCard,
            {
              scale: 0.92,
              y: -12,
              transformOrigin: 'top center',
              ease: 'none',
            },
            0,
          );

          if (dimOverlay) {
            deckTl.to(
              dimOverlay,
              {
                opacity: 0.14,
                ease: 'none',
              },
              0,
            );
          }
        }
      },
      page,
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-dvh flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. SPLIT HERO SECTION (65% Left / 35% Right) */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-12 items-start">
            {/* Left Column (65%) */}
            <div className="flex flex-col items-start gap-6">
              <span
                data-hero-badge
                role="status"
                className="inline-flex items-center gap-2.5 bg-surface text-ink border-2 border-border rounded-none px-3 py-1.5 font-mono text-mono-sm"
              >
                <span
                  className="w-2.5 h-2.5 status-dot status-dot-pulse shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_CONTENT.statusBadge}</span>
              </span>

              <div className="flex flex-col gap-3">
                <h1
                  data-hero-title
                  className="font-display text-display-xl-mobile md:text-display-xl text-ink uppercase text-balance"
                >
                  {SITE_CONTENT.name}
                </h1>
                <p
                  data-hero-subtitle
                  className="font-headline text-headline-md text-ink text-balance"
                >
                  {SITE_CONTENT.roleHeadline}
                </p>
              </div>

              <p
                data-hero-bio
                className="font-body text-body-lg text-ink-muted max-w-prose text-pretty"
              >
                {SITE_CONTENT.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span data-hero-cta className="inline-flex">
                  <a
                    href="#projects"
                    data-cv-detect="EXPLORE_WORK | 1.00"
                    className="brutal-press-mint inline-flex items-center justify-center gap-2 bg-mint hover:bg-mint-hover text-on-mint border-2 border-border rounded-none px-6 py-3 font-mono text-mono-md font-bold"
                  >
                    <span>Explore Projects</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </span>

                <span data-hero-cta className="inline-flex">
                  <a
                    href={SITE_CONTENT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-press inline-flex items-center justify-center gap-1.5 bg-surface hover:bg-mint text-ink hover:text-on-mint border-2 border-border rounded-none px-6 py-3 font-mono text-mono-md font-bold"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </span>

                <span data-hero-cta className="inline-flex">
                  <a
                    href={SITE_CONTENT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-press inline-flex items-center justify-center gap-1.5 bg-surface hover:bg-mint text-ink hover:text-on-mint border-2 border-border rounded-none px-6 py-3 font-mono text-mono-md font-bold"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </span>
              </div>
            </div>

            {/* Right Column (35%): Monochrome SYSTEM_SPEC Card */}
            <aside
              data-hero-spec
              aria-label="System Specification"
              className="bg-surface text-ink border-2 border-border rounded-none shadow-brutal flex flex-col"
            >
              <div className="bg-surface-muted text-ink border-b-2 border-border px-4 py-3 flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm font-bold uppercase">
                  SYSTEM_SPEC
                </span>
                <span className="font-mono text-mono-sm text-ink-muted">
                  {SITE_CONTENT.specRevision}
                </span>
              </div>

              <dl className="divide-y divide-border-subtle m-0">
                {SITE_CONTENT.systemSpec.map((item) => (
                  <div
                    key={item.label}
                    className={`px-4 py-4 flex flex-col gap-1 ${
                      item.highlight ? 'bg-surface-muted' : ''
                    }`}
                  >
                    <dt className="font-mono text-mono-sm text-ink-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="font-mono text-mono-md text-ink font-bold m-0 flex items-center gap-2">
                      {item.showStatusDot && (
                        <span
                          className="w-2 h-2 status-dot status-dot-pulse inline-block shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* 2. FULL-WIDTH SCROLL-REACTIVE TECH STACK MARQUEE BAR */}
        <TechMarquee />

        {/* 3. SELECTED WORK SECTION ("01 / SELECTED WORK" — Sticky Stacked Blueprint Card Deck) */}
        <section
          id="projects"
          className="scroll-mt-20 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24"
        >
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-ink-muted uppercase">
              01 / SELECTED WORK
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase text-balance">
              Featured Engineering Systems
            </h2>
            <div
              data-anim-divider
              className="mt-4 h-[2px] w-full bg-border origin-left"
              aria-hidden="true"
            />
          </div>

          <div
            data-project-deck
            className="flex flex-col gap-12 pb-16"
          >
            {PROJECTS.map((project, index) => (
              <div
                key={project.slug}
                data-deck-slot
                className={DECK_STICKY_OFFSETS[index] ?? 'lg:sticky lg:top-[168px] lg:z-[40]'}
              >
                <div data-deck-card className="will-change-transform">
                  <div data-anim="project-card">
                    <ProjectCard
                      project={project}
                      index={index}
                      total={PROJECTS.length}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. CAPABILITIES SECTION ("02 / CAPABILITIES") */}
        <section
          id="stack"
          className="scroll-mt-20 max-w-7xl mx-auto px-6 lg:px-8 pb-16 lg:pb-24"
        >
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-ink-muted uppercase">
              02 / CAPABILITIES
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase text-balance">
              Technical Stack
            </h2>
            <div
              data-anim-divider
              className="mt-4 h-[2px] w-full bg-border origin-left"
              aria-hidden="true"
            />
          </div>

          {/* 3-Column Bordered Grid — Crisp Badges, No Skill Bars */}
          <div className="grid grid-cols-1 md:grid-cols-3 bg-surface border-2 border-border divide-y-2 md:divide-y-0 md:divide-x-2 divide-border shadow-brutal">
            {SITE_CONTENT.capabilities.map((group) => (
              <div key={group.index} className="p-6 overflow-hidden">
                <div
                  data-anim="capability-col"
                  className="flex flex-col gap-6"
                >
                  <div className="border-b-2 border-border pb-3 flex items-center justify-between gap-2">
                    <h3 className="font-headline text-headline-sm text-ink">
                      {group.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-ink-muted tabular-nums">
                      {group.index}
                    </span>
                  </div>

                  <ul
                    role="list"
                    aria-label={`${group.title} skills`}
                    className="tag-list gap-2"
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="bg-surface-muted border border-border-tag px-3 py-1 font-mono text-mono-sm text-ink"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
