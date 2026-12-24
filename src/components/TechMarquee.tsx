import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SITE_CONTENT } from '../data/projects';
import {
  gsap,
  MOTION_SAFE_QUERY,
  ScrollTrigger,
  SNAP_EASE,
} from '../lib/gsap';

export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  const decayCallRef = useRef<gsap.core.Tween | null>(null);

  const userPausedRef = useRef(false);
  const hoverPausedRef = useRef(false);
  const focusPausedRef = useRef(false);

  const isEffectivelyPaused = useCallback(
    () =>
      userPausedRef.current ||
      hoverPausedRef.current ||
      focusPausedRef.current,
    [],
  );

  const syncPlaybackSpeed = useCallback(() => {
    const loop = loopRef.current;
    if (!loop) return;

    decayCallRef.current?.kill();
    decayCallRef.current = null;

    if (isEffectivelyPaused()) {
      gsap.to(loop, {
        timeScale: 0,
        duration: 0.16,
        ease: SNAP_EASE,
        overwrite: true,
      });
    } else {
      gsap.to(loop, {
        timeScale: 1,
        duration: 0.24,
        ease: SNAP_EASE,
        overwrite: true,
      });
    }
  }, [isEffectivelyPaused]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      MOTION_SAFE_QUERY,
      () => {
        const loop = gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          },
        );

        loopRef.current = loop;

        if (isEffectivelyPaused()) {
          loop.timeScale(0);
        }

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            if (isEffectivelyPaused()) return;

            const velocity = Math.abs(self.getVelocity());
            if (velocity < 25) return;

            const boostedScale = gsap.utils.clamp(1, 3.2, 1 + velocity / 850);

            gsap.to(loop, {
              timeScale: boostedScale,
              duration: 0.12,
              ease: SNAP_EASE,
              overwrite: true,
            });

            decayCallRef.current?.kill();
            decayCallRef.current = gsap.delayedCall(0.12, () => {
              if (!isEffectivelyPaused()) {
                gsap.to(loop, {
                  timeScale: 1,
                  duration: 0.45,
                  ease: SNAP_EASE,
                  overwrite: true,
                });
              }
            });
          },
        });

        return () => {
          decayCallRef.current?.kill();
          decayCallRef.current = null;
          gsap.killTweensOf(loop);
          loopRef.current = null;
        };
      },
      section,
    );

    return () => {
      mm.revert();
    };
  }, [isEffectivelyPaused]);

  const handleTogglePause = () => {
    const next = !paused;
    setPaused(next);
    userPausedRef.current = next;
    syncPlaybackSpeed();
  };

  const handlePointerEnter = () => {
    hoverPausedRef.current = true;
    syncPlaybackSpeed();
  };

  const handlePointerLeave = () => {
    hoverPausedRef.current = false;
    syncPlaybackSpeed();
  };

  const handleFocusCapture = () => {
    focusPausedRef.current = true;
    syncPlaybackSpeed();
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      focusPausedRef.current = false;
      syncPlaybackSpeed();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Core technology stack"
      className="relative w-full bg-surface border-y-2 border-border overflow-hidden"
    >
      <div className="flex items-center">
        <div
          className="flex-1 overflow-hidden py-3"
          onMouseEnter={handlePointerEnter}
          onMouseLeave={handlePointerLeave}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
        >
          <div ref={trackRef} className="marquee-track">
            <ul
              role="list"
              className="flex items-center gap-8 px-4 font-mono text-mono-md font-bold text-ink uppercase whitespace-nowrap"
            >
              {SITE_CONTENT.marqueeItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span className="text-ink-muted" aria-hidden="true">
                    //
                  </span>
                </li>
              ))}
            </ul>

            <ul
              aria-hidden="true"
              className="flex items-center gap-8 px-4 font-mono text-mono-md font-bold text-ink uppercase whitespace-nowrap"
            >
              {SITE_CONTENT.marqueeItems.map((item) => (
                <li key={`${item}-dup`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span className="text-ink-muted">//</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={handleTogglePause}
          aria-label={paused ? 'Resume technology marquee' : 'Pause technology marquee'}
          className="shrink-0 bg-surface-muted hover:bg-mint text-ink hover:text-on-mint border-l-2 border-border px-3 py-3 font-mono text-mono-sm font-bold inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 transition-colors duration-120"
        >
          {paused ? (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">PLAY</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">PAUSE</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
