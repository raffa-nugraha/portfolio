import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { AnimatedMetricText } from '../components/AnimatedMetricText';
import { ProjectMediaShowcase } from '../components/ProjectMediaShowcase';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import { getNextProject, getProjectBySlug } from '../data/projects';
import { useScrollProgressBar } from '../hooks/useScrollProgressBar';
import {
  gsap,
  MOTION_SAFE_QUERY,
  ScrollTrigger,
  SHARP_EASE,
  SNAP_EASE,
} from '../lib/gsap';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useScrollProgressBar(slug ?? 'not-found');

  useEffect(() => {
    document.title = project
      ? `${project.title} — Case Study | Raffa Nugraha`
      : 'Project Not Found | Raffa Nugraha';
  }, [project]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !project) return;

    const mm = gsap.matchMedia();

    mm.add(
      MOTION_SAFE_QUERY,
      () => {
        // 1. Snappy Case Study Header & Showcase Entrance
        const headerTl = gsap.timeline({
          defaults: { ease: SHARP_EASE, clearProps: 'transform,opacity' },
        });

        headerTl
          .from('[data-detail-badge]', {
            y: 12,
            opacity: 0,
            duration: 0.28,
            stagger: 0.05,
          })
          .from(
            '[data-detail-title]',
            { y: 22, opacity: 0, duration: 0.4 },
            '-=0.16',
          )
          .from(
            '[data-detail-subtitle]',
            { y: 14, opacity: 0, duration: 0.34, ease: SNAP_EASE },
            '-=0.22',
          )
          .from(
            '[data-detail-cta]',
            {
              y: 14,
              opacity: 0,
              duration: 0.3,
              stagger: 0.06,
              ease: SNAP_EASE,
            },
            '-=0.18',
          )
          .from(
            '[data-detail-media]',
            { y: 20, opacity: 0, duration: 0.44, ease: SHARP_EASE },
            '-=0.16',
          );

        // 2. Major 2px Horizontal Section Dividers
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

        // 3. Staggered Snap-In for Case Study Cards & Spec Sidebar (once: true)
        const revealCards = gsap.utils.toArray<HTMLElement>(
          '[data-detail-card]',
          page,
        );
        if (revealCards.length > 0) {
          gsap.set(revealCards, { y: 28, opacity: 0 });
          ScrollTrigger.batch(revealCards, {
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

        return () => {
          gsap.killTweensOf(revealCards);
        };
      },
      page,
    );

    return () => {
      mm.revert();
    };
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-dvh flex flex-col">
        <header className="sticky top-0 z-50 bg-canvas border-b-2 border-border">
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
              to="/#projects"
              className="brutal-press inline-flex items-center justify-center gap-2 bg-surface hover:bg-mint text-ink hover:text-on-mint border-2 border-border rounded-none px-4 py-2 font-mono text-mono-md font-bold"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
            <div className="flex items-center gap-4">
              <nav aria-label="Breadcrumb" className="font-mono text-mono-sm text-ink-muted uppercase">
                PROJECTS / 404
              </nav>
              <ThemeToggleButton />
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto px-6 lg:px-8 py-24 flex items-center">
          <div className="w-full bg-surface border-2 border-border shadow-brutal p-8 flex flex-col items-start gap-6">
            <span className="font-mono text-mono-sm bg-mint text-on-mint border border-border-tag px-3 py-1 uppercase font-bold">
              ERROR 404
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase">
              Case Study Not Found
            </h1>
            <p className="font-body text-body-md text-ink-muted max-w-prose">
              No project matches slug <code className="font-mono text-ink bg-surface-muted px-1.5 py-0.5">{slug}</code>.
              Return to the portfolio overview to explore available engineering case studies.
            </p>
            <Link
              to="/#projects"
              className="brutal-press-mint inline-flex items-center gap-2 bg-mint hover:bg-mint-hover text-on-mint border-2 border-border px-6 py-3 font-mono text-mono-md font-bold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Selected Work</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div ref={pageRef} className="min-h-dvh flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to case study
      </a>

      {/* 1. STICKY DETAIL TOP BAR */}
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
            to="/#projects"
            className="brutal-press inline-flex items-center justify-center gap-2 bg-surface hover:bg-mint text-ink hover:text-on-mint border-2 border-border rounded-none px-4 py-2 font-mono text-mono-md font-bold"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-4 min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="hidden sm:block font-mono text-mono-sm text-ink-muted uppercase truncate"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/#projects" className="hover:text-ink underline-offset-4 hover:underline">
                    PROJECTS
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink font-bold truncate">
                  {project.code}
                </li>
              </ol>
            </nav>

            <ThemeToggleButton />
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-8 py-12 lg:py-16 flex flex-col gap-12"
      >
        {/* 2. PROJECT HEADER */}
        <section className="flex flex-col items-start gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.categoryBadges.map((badge) => (
              <span
                key={badge}
                data-detail-badge
                className="bg-surface text-ink border border-border-tag px-3 py-1 font-mono text-mono-sm uppercase"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h1
              data-detail-title
              className="font-display text-display-xl-mobile md:text-display-xl text-ink uppercase text-balance"
            >
              {project.title}
            </h1>
            <p
              data-detail-subtitle
              className="font-headline text-headline-md text-ink-muted text-balance"
            >
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span data-detail-cta className="inline-flex">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-press-mint inline-flex items-center justify-center gap-2 bg-mint hover:bg-mint-hover text-on-mint border-2 border-border rounded-none px-6 py-3 font-mono text-mono-md font-bold"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </span>

            <span data-detail-cta className="inline-flex">
              <a
                href="#demo-player"
                className="brutal-press inline-flex items-center justify-center gap-2 bg-surface hover:bg-mint text-ink hover:text-on-mint border-2 border-border rounded-none px-6 py-3 font-mono text-mono-md font-bold"
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Watch Demo</span>
              </a>
            </span>
          </div>
        </section>

        {/* 3. HERO 16:9 MEDIA SHOWCASE (Supports <video> or fallback <img> / schematic) */}
        <div data-detail-media>
          <ProjectMediaShowcase key={project.slug} project={project} />
        </div>

        {/* 4. KEY METRICS BAR (4-column bordered grid with crisp 2px inner seams at all breakpoints) */}
        <section aria-label="Key Engineering Metrics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-border border-2 border-border shadow-brutal">
            {project.keyMetrics.map((metric) => (
              <div
                key={`${project.slug}-${metric.label}`}
                className={`p-6 flex flex-col gap-2 ${
                  metric.highlight
                    ? 'bg-mint text-on-mint'
                    : 'bg-surface text-ink'
                }`}
              >
                <span
                  className={`font-mono text-mono-sm uppercase ${
                    metric.highlight ? 'text-on-mint' : 'text-ink-muted'
                  }`}
                >
                  {metric.label}
                </span>
                <AnimatedMetricText
                  key={`${project.slug}-${metric.label}-val`}
                  text={metric.value}
                  className="font-mono text-mono-lg font-bold tabular-nums"
                />
              </div>
            ))}
          </div>
        </section>

        <div
          data-anim-divider
          className="h-[2px] w-full bg-border origin-left"
          aria-hidden="true"
        />

        {/* 5. TWO-COLUMN CASE STUDY BODY (65% Left / 35% Sticky Spec Sidebar) */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-12 items-start">
          {/* Left Column (65%) */}
          <div className="flex flex-col gap-12 min-w-0">
            {/* 01. The Problem */}
            <article
              data-detail-card
              className="bg-surface border-2 border-border shadow-brutal p-6 lg:p-8 flex flex-col gap-4"
            >
              <h2 className="font-headline text-headline-lg text-ink">
                01. The Problem
              </h2>
              {project.problem.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-md text-ink-muted max-w-prose text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </article>

            {/* 02. System Architecture & Approach */}
            <article
              data-detail-card
              className="bg-surface border-2 border-border shadow-brutal p-6 lg:p-8 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg text-ink">
                  02. System Architecture &amp; Approach
                </h2>
                <p className="font-body text-body-md text-ink-muted max-w-prose text-pretty">
                  {project.architectureOverview}
                </p>
              </div>

              {/* Bordered 3-Stage Architectural Flow Box */}
              <div
                className="bg-surface-muted border-2 border-border p-5 lg:p-6 flex flex-col gap-4"
                role="region"
                aria-label={`${project.title} system architecture stages`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                  <span className="font-mono text-mono-sm text-ink uppercase">
                    {project.architectureFlowLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-ink-muted uppercase">
                    {project.architectureProtocol}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                  {project.architectureStages.map((stage) => (
                    <div
                      key={stage.stage}
                      className="bg-surface border-2 border-border p-4 flex flex-col gap-2"
                    >
                      <span className="font-mono text-mono-sm bg-mint text-on-mint px-2 py-0.5 self-start font-bold">
                        {stage.stage}
                      </span>
                      <h3 className="font-headline text-headline-sm text-ink">
                        {stage.title}
                      </h3>
                      <p className="font-mono text-mono-sm text-ink-muted font-normal">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* 03. Key Engineering Decisions */}
            <article
              data-detail-card
              className="bg-surface border-2 border-border shadow-brutal p-6 lg:p-8 flex flex-col gap-6"
            >
              <h2 className="font-headline text-headline-lg text-ink">
                03. Key Engineering Decisions
              </h2>

              <div className="flex flex-col divide-y divide-border-subtle">
                {project.decisions.map((decision, idx) => (
                  <div
                    key={decision.title}
                    className={`flex flex-col gap-2 ${
                      idx > 0 ? 'pt-6' : ''
                    } ${idx < project.decisions.length - 1 ? 'pb-6' : ''}`}
                  >
                    <h3 className="font-headline text-headline-sm text-ink">
                      {decision.title}
                    </h3>
                    <p className="font-body text-body-md text-ink-muted max-w-prose text-pretty">
                      {decision.body}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Right Column (35% Sticky Sidebar): Compact Spec Box */}
          <aside
            data-detail-card
            aria-label="Project Specification"
            className="lg:sticky lg:top-24 bg-surface text-ink border-2 border-border rounded-none shadow-brutal flex flex-col"
          >
            <div className="bg-surface-muted text-ink border-b-2 border-border px-4 py-3 flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm font-bold uppercase">
                PROJECT_SPEC
              </span>
              <span className="font-mono text-mono-sm text-ink-muted uppercase">
                {project.code}
              </span>
            </div>

            <dl className="divide-y divide-border-subtle m-0">
              <div className="px-4 py-4 flex flex-col gap-1">
                <dt className="font-mono text-mono-sm text-ink-muted uppercase">
                  ROLE
                </dt>
                <dd className="font-mono text-mono-md text-ink font-bold m-0">
                  {project.role}
                </dd>
              </div>

              <div className="px-4 py-4 flex flex-col gap-1">
                <dt className="font-mono text-mono-sm text-ink-muted uppercase">
                  TIMELINE
                </dt>
                <dd className="font-mono text-mono-md text-ink font-bold m-0">
                  {project.timeline}
                </dd>
              </div>

              <div className="px-4 py-4 flex flex-col gap-3">
                <dt className="font-mono text-mono-sm text-ink-muted uppercase">
                  TECH STACK
                </dt>
                <dd className="m-0">
                  <ul role="list" className="tag-list gap-2">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="bg-surface-muted border border-border-tag px-2 py-1 font-mono text-mono-sm text-ink"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="px-4 py-4 flex flex-col gap-2">
                <dt className="font-mono text-mono-sm text-ink-muted uppercase">
                  REPOSITORY
                </dt>
                <dd className="m-0">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-press-mint inline-flex items-center justify-between gap-2 w-full bg-mint hover:bg-mint-hover text-on-mint border-2 border-border px-3 py-2 font-mono text-mono-sm font-bold"
                  >
                    <span className="truncate">{project.repoDisplay}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        <div
          data-anim-divider
          className="h-[2px] w-full bg-border origin-left"
          aria-hidden="true"
        />

        {/* 6. BOTTOM PROJECT NAVIGATOR */}
        <nav aria-label="Project Pagination" className="pt-2 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-border bg-surface shadow-brutal">
            <Link
              to="/#projects"
              className="p-6 lg:p-8 flex flex-col gap-2 bg-surface text-ink hover:bg-surface-muted transition-colors duration-120"
            >
              <span className="font-mono text-mono-sm text-ink-muted uppercase">
                RETURN
              </span>
              <span className="inline-flex items-center gap-2 font-headline text-headline-md text-ink">
                <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Back to All Projects</span>
              </span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="p-6 lg:p-8 flex flex-col gap-2 bg-mint hover:bg-mint-hover text-on-mint border-t-2 md:border-t-0 md:border-l-2 border-border md:items-end md:text-right transition-colors duration-120"
            >
              <span className="font-mono text-mono-sm text-on-mint uppercase">
                CONTINUE READING
              </span>
              <span className="inline-flex items-center gap-2 font-headline text-headline-md text-on-mint">
                <span>Next Project: {nextProject.title}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </nav>
      </main>
    </div>
  );
}
