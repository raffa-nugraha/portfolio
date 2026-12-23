import { useCallback, useEffect, useRef } from 'react';
import {
  gsap,
  REDUCED_MOTION_QUERY,
  ScrollTrigger,
  SNAP_EASE,
} from '../lib/gsap';

export const BOOT_STORAGE_KEY = 'raffa_boot_complete';

export function shouldRunBootPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return false;
  try {
    return window.sessionStorage.getItem(BOOT_STORAGE_KEY) !== 'true';
  } catch {
    return false;
  }
}

function markBootComplete(): void {
  try {
    window.sessionStorage.setItem(BOOT_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

interface BootPreloaderProps {
  readonly onShutterOpen: () => void;
  readonly onComplete: () => void;
}

export function BootPreloader({
  onShutterOpen,
  onComplete,
}: BootPreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const telemetryRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const readyBadgeRef = useRef<HTMLDivElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const scrollLockedRef = useRef(false);
  const savedOverflowRef = useRef<{ html: string; body: string }>({
    html: '',
    body: '',
  });

  const unlockScroll = useCallback(() => {
    if (!scrollLockedRef.current) return;
    scrollLockedRef.current = false;
    document.documentElement.style.overflow = savedOverflowRef.current.html;
    document.body.style.overflow = savedOverflowRef.current.body;
  }, []);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    timelineRef.current?.kill();
    timelineRef.current = null;

    markBootComplete();
    unlockScroll();
    onShutterOpen();
    onComplete();

    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [onComplete, onShutterOpen, unlockScroll]);

  useEffect(() => {
    // Bypass immediately if reduced motion or already completed this session
    if (!shouldRunBootPreloader()) {
      onShutterOpen();
      onComplete();
      return;
    }

    const root = rootRef.current;
    const topPanel = topPanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const seam = seamRef.current;
    const telemetry = telemetryRef.current;
    const percentEl = percentRef.current;
    const progressBar = progressBarRef.current;
    const readyBadge = readyBadgeRef.current;
    const skipBtn = skipBtnRef.current;

    if (
      !root ||
      !topPanel ||
      !bottomPanel ||
      !seam ||
      !telemetry ||
      !percentEl ||
      !progressBar ||
      !readyBadge
    ) {
      return;
    }

    finishedRef.current = false;

    // Lock vertical scroll while preloader is active
    savedOverflowRef.current = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    };
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    scrollLockedRef.current = true;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const ctx = gsap.context(() => {
      const statusLines = gsap.utils.toArray<HTMLElement>(
        '[data-boot-line]',
        root,
      );
      const counter = { value: 0 };

      gsap.set(statusLines, { opacity: 0, x: -10 });
      gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(readyBadge, { opacity: 0, scale: 0.92 });
      gsap.set(seam, { scaleX: 0, transformOrigin: 'center center' });
      percentEl.textContent = '00%';

      const tl = gsap.timeline({
        onComplete: () => {
          if (finishedRef.current) return;
          finishedRef.current = true;
          markBootComplete();
          unlockScroll();
          onComplete();
          window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        },
      });

      timelineRef.current = tl;

      // 1. Center Mint seam draw + fast staggered boot telemetry lines
      tl.to(seam, {
        scaleX: 1,
        duration: 0.35,
        ease: 'expo.out',
      })
        .to(
          statusLines,
          {
            opacity: 1,
            x: 0,
            duration: 0.2,
            stagger: 0.14,
            ease: SNAP_EASE,
          },
          0.08,
        )
        // 2. Crisp 1.1s percentage counter (00% -> 100%) synced with Mint progress bar
        .to(
          counter,
          {
            value: 100,
            duration: 1.1,
            ease: 'power2.inOut',
            onUpdate: () => {
              const pct = Math.min(100, Math.round(counter.value));
              percentEl.textContent = `${String(pct).padStart(2, '0')}%`;
            },
          },
          0.12,
        )
        .to(
          progressBar,
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power2.inOut',
          },
          0.12,
        )
        // 3. Brief [SYSTEM_READY] Mint flash (~0.15s)
        .to(readyBadge, {
          opacity: 1,
          scale: 1,
          duration: 0.12,
          ease: SNAP_EASE,
        })
        .to({}, { duration: 0.15 })
        // 4. Center telemetry & skip button snap out
        .to([telemetry, seam, skipBtn].filter(Boolean), {
          opacity: 0,
          duration: 0.16,
          ease: 'power3.in',
        })
        // 5. Trigger Hero Entrance + restore scroll right as shutters split open
        .add(() => {
          if (finishedRef.current) return;
          root.style.pointerEvents = 'none';
          markBootComplete();
          unlockScroll();
          onShutterOpen();
        })
        // 6. Dramatic split shutter wipe (top -> -100%, bottom -> +100%)
        .to(
          topPanel,
          {
            yPercent: -100,
            duration: 0.65,
            ease: 'expo.inOut',
          },
          'shutter',
        )
        .to(
          bottomPanel,
          {
            yPercent: 100,
            duration: 0.65,
            ease: 'expo.inOut',
          },
          'shutter',
        );
    }, root);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      timelineRef.current = null;
      ctx.revert();
      unlockScroll();
    };
  }, [handleSkip, onComplete, onShutterOpen, unlockScroll]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Initializing portfolio interface"
      className="fixed inset-0 z-[10000] select-none overflow-hidden"
    >
      {/* Top Split Shutter Panel (50% height) */}
      <div
        ref={topPanelRef}
        aria-hidden="true"
        className="dark-tech-grid absolute inset-x-0 top-0 h-1/2 border-b border-mint will-change-transform"
      />

      {/* Bottom Split Shutter Panel (50% height) */}
      <div
        ref={bottomPanelRef}
        aria-hidden="true"
        className="dark-tech-grid absolute inset-x-0 bottom-0 h-1/2 border-t border-mint will-change-transform"
      />

      {/* Crisp 2px Mint Horizontal Center Seam */}
      <div
        ref={seamRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-mint z-10 will-change-transform"
      />

      {/* Centered Boot Telemetry Console */}
      <div
        ref={telemetryRef}
        className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center p-6"
      >
        <div className="w-full max-w-xl bg-[#09090B] border-2 border-mint px-6 py-6 sm:px-8 sm:py-7 shadow-[6px_6px_0_#2DD4BF]">
          {/* Staggered Status Lines */}
          <div className="font-mono text-xs sm:text-sm leading-relaxed space-y-1.5 mb-6">
            <p data-boot-line className="text-mint font-bold m-0">
              &gt; BOOT_SEQ // RAFFA.NUGRAHA
            </p>
            <p data-boot-line className="text-on-preview m-0">
              &gt; LOADING_WEIGHTS: YOLOv8s-Worldv2{' '}
              <span className="text-mint font-bold">[OK]</span>
            </p>
            <p data-boot-line className="text-on-preview/85 m-0">
              &gt; MOUNTING_PORTFOLIO_UI...
            </p>
          </div>

          {/* Massive Percentage Counter + Ready Badge */}
          <div className="flex items-end justify-between gap-4 mb-4">
            <span
              ref={percentRef}
              className="font-mono text-5xl sm:text-7xl font-bold leading-none tracking-tight text-on-preview tabular-nums"
            >
              00%
            </span>

            <div
              ref={readyBadgeRef}
              className="bg-mint text-ink font-mono text-xs sm:text-sm font-bold px-2.5 py-1 uppercase tracking-wider shrink-0"
            >
              [SYSTEM_READY]
            </div>
          </div>

          {/* Crisp Mint Horizontal Progress Bar */}
          <div className="h-2.5 w-full bg-[#18181B] border border-mint/60 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-mint will-change-transform"
            />
          </div>
        </div>
      </div>

      {/* Unobtrusive SKIP [ESC] Control */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        className="fixed bottom-5 right-5 z-30 bg-[#09090B] hover:bg-mint text-on-preview hover:text-ink border-2 border-mint/80 px-3.5 py-2 font-mono text-xs font-bold tracking-wider uppercase cursor-pointer transition-colors duration-120"
      >
        SKIP [ESC]
      </button>
    </div>
  );
}
