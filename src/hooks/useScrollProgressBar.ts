import { useEffect } from 'react';
import { gsap, REDUCED_MOTION_QUERY } from '../lib/gsap';

/**
 * Scrubs the existing `#scroll-progress-bar` element from scaleX 0 to 1
 * across the full document scroll height.
 */
export function useScrollProgressBar(routeKey?: string): void {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            start: 0,
            end: 'max',
            scrub: prefersReduced ? true : 0.1,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [routeKey]);
}
