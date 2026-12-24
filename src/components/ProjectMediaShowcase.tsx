import { useState } from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectMediaShowcaseProps {
  readonly project: Project;
}

export function ProjectMediaShowcase({ project }: ProjectMediaShowcaseProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const hasVideo = Boolean(project.media.videoSrc) && !videoFailed;
  const hasImage = !hasVideo && Boolean(project.media.imageSrc) && !imageFailed;

  const statusLabel = hasVideo
    ? 'VIDEO DEMO'
    : hasImage
      ? 'PREVIEW IMAGE'
      : 'SYSTEM PREVIEW';

  return (
    <section
      id="demo-player"
      aria-label={`${project.title} media showcase`}
      className="scroll-mt-24"
    >
      <figure className="bg-surface-preview text-on-preview border-2 border-border shadow-brutal-lg flex flex-col m-0">
        {/* Technical frame header */}
        <figcaption className="bg-surface-muted text-ink border-b-2 border-border px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase">
            {hasVideo ? (
              <Film className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{project.media.label}</span>
          </span>
          <span className="font-mono text-mono-sm bg-mint text-on-mint border border-[#09090B] px-2 py-0.5 uppercase font-bold">
            {statusLabel}
          </span>
        </figcaption>

        {/* 16:9 Media Viewport */}
        <div className="aspect-video w-full relative overflow-hidden">
          {hasVideo && project.media.videoSrc ? (
            <video
              key={project.media.videoSrc}
              src={project.media.videoSrc}
              poster={project.media.posterSrc}
              muted
              loop
              playsInline
              controls
              width={1280}
              height={720}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover object-center block bg-surface-preview"
            >
              Your browser does not support embedded video playback.
            </video>
          ) : hasImage && project.media.imageSrc ? (
            <img
              src={project.media.imageSrc}
              alt={project.media.imageAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-center block"
            />
          ) : (
            <div className="w-full h-full p-4 md:p-8 flex flex-col justify-between gap-4">
              {/* Top HUD */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3F3F46] pb-3">
                <span className="font-mono text-mono-sm text-on-preview">
                  {project.media.detailHudLeft}
                </span>
                <span className="font-mono text-mono-sm bg-mint text-on-mint px-3 py-1 font-bold tabular-nums">
                  {project.media.detailHudRight}
                </span>
              </div>

              {/* Technical visual schematic */}
              <div className="flex-1 min-h-0 flex items-center justify-center">
                <ProjectVisual
                  variant={project.media.previewVariant}
                  alt={project.media.imageAlt}
                  mode="detail"
                />
              </div>

              {/* Bottom Media Placeholder Bar */}
              <div className="border-t border-[#3F3F46] pt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-mono-sm text-on-preview">
                <span>16:9 MEDIA SLOT READY · SUPPORTS MP4/WEBM OR SCREENSHOT</span>
                <span className="text-mint tabular-nums">
                  src/data/projects.ts
                </span>
              </div>
            </div>
          )}
        </div>
      </figure>
    </section>
  );
}
