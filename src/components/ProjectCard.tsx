import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { AnimatedMetricText } from './AnimatedMetricText';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
  readonly total: number;
}

export function ProjectCard({ project, index, total }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const detailPath = `/projects/${project.slug}`;
  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const showScreenshot = Boolean(project.media.cardImageSrc) && !imageFailed;

  return (
    <article
      data-cv-detect={project.cvLabel}
      className="relative brutal-card-press bg-surface text-ink border-2 border-border rounded-none flex flex-col overflow-hidden"
    >
      {/* Crisp dark dim overlay driven by GSAP ScrollTrigger as the next deck card stacks over */}
      <div
        data-deck-dim
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-[#000000] opacity-0"
      />

      {/* Top Blueprint Index Strip (peeks above stacked cards on desktop) */}
      <div className="bg-surface-muted border-b-2 border-border px-4 lg:px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="bg-[#09090B] text-mint border border-border-tag font-mono text-mono-sm font-bold px-2.5 py-0.5 tabular-nums shrink-0">
            {indexLabel}
          </span>
          <span className="font-mono text-mono-sm text-ink font-bold uppercase truncate">
            {project.categoryLabel}
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-mono-sm text-ink-muted uppercase shrink-0 tabular-nums">
          {project.code} · {project.timeline}
        </span>
      </div>

      {/* Wide Horizontal 2-Column Split on Desktop (~55% Left Media / ~45% Right Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr]">
        {/* Left (~55%): 16:9 Dark Framed Preview */}
        <Link
          to={detailPath}
          aria-label={`Open ${project.title} case study`}
          className="relative flex items-center justify-center aspect-video lg:aspect-auto lg:min-h-[380px] bg-surface-preview text-on-preview border-b-2 lg:border-b-0 lg:border-r-2 border-border overflow-hidden focus-visible:outline-offset-[-4px]"
        >
          {showScreenshot && project.media.cardImageSrc ? (
            <div className="aspect-video w-full h-full overflow-hidden">
              <img
                src={project.media.cardImageSrc}
                alt={project.media.imageAlt}
                width={960}
                height={540}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-center block"
              />
            </div>
          ) : (
            <div className="w-full h-full p-5 lg:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#3F3F46] pb-2.5">
                <span className="font-mono text-mono-sm text-on-preview truncate">
                  {project.media.cardHeaderLeft}
                </span>
                <span className="font-mono text-mono-sm bg-mint text-on-mint px-2 py-0.5 font-bold shrink-0">
                  {project.media.cardHeaderBadge}
                </span>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center py-2">
                <ProjectVisual
                  variant={project.media.previewVariant}
                  alt={project.media.imageAlt}
                  mode="detail"
                />
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#3F3F46] pt-2.5 font-mono text-mono-sm text-on-preview tabular-nums">
                <span className="truncate">{project.media.cardFooterLeft}</span>
                <span className="shrink-0">{project.media.cardFooterRight}</span>
              </div>
            </div>
          )}
        </Link>

        {/* Right (~45%): Details, Mint KPI Strip, Tech Tags & Actions */}
        <div className="p-6 lg:p-8 flex flex-col justify-between gap-6 bg-surface">
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-headline text-headline-md lg:text-headline-lg text-ink">
                <Link
                  to={detailPath}
                  className="hover:underline decoration-2 underline-offset-4"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="font-mono text-mono-sm text-ink-muted mt-1.5">
                {project.tagline}
              </p>
            </div>

            <p className="font-body text-body-md text-ink-muted text-pretty">
              {project.shortDescription}
            </p>

            {/* Mint-highlighted KPI Metrics Strip — always jet-black text on Mint */}
            <div className="bg-mint text-on-mint border-2 border-border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-mono text-mono-sm font-bold uppercase">
                {project.cardKpiLabel}
              </span>
              <AnimatedMetricText
                text={project.metrics.join(' · ')}
                className="font-mono text-mono-md font-bold tabular-nums"
              />
            </div>

            {/* 1px bordered tech stack tags (no shadow) */}
            <ul
              role="list"
              aria-label={`${project.title} technologies`}
              className="tag-list gap-2"
            >
              {project.techStack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="border border-border-tag bg-surface-muted px-2.5 py-1 font-mono text-mono-sm text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <footer className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
            <Link
              to={detailPath}
              aria-label={`Case Study for ${project.title}`}
              className="brutal-press-mint inline-flex items-center gap-2 bg-mint hover:bg-mint-hover text-on-mint border-2 border-border px-4 py-2 font-mono text-mono-md font-bold"
            >
              <span>Case Study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source on GitHub`}
              className="inline-flex items-center gap-1.5 font-mono text-mono-md font-bold text-ink hover:bg-surface-muted border border-border-tag px-3 py-2 transition-colors duration-120"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </footer>
        </div>
      </div>
    </article>
  );
}
