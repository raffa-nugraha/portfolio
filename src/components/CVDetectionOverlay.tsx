import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, SNAP_EASE } from '../lib/gsap';

const CV_HUD_MEDIA_QUERY =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

const BOX_PADDING = 6;
const LABEL_TOP_CLEARANCE = 34;
const CURSOR_OFFSET = 14;
const EDGE_FLIP_X_THRESHOLD = 150;
const EDGE_FLIP_Y_THRESHOLD = 48;

export function CVDetectionOverlay() {
  const { pathname } = useLocation();
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(CV_HUD_MEDIA_QUERY).matches;
  });

  // Sibling Tree 1: Independent Cursor Crosshair + X/Y Readout
  const cursorLayerRef = useRef<HTMLDivElement | null>(null);
  const crosshairHRef = useRef<HTMLDivElement | null>(null);
  const crosshairVRef = useRef<HTMLDivElement | null>(null);
  const crosshairCenterRef = useRef<HTMLDivElement | null>(null);
  const coordBadgeRef = useRef<HTMLDivElement | null>(null);
  const coordTextRef = useRef<HTMLSpanElement | null>(null);

  // Sibling Tree 2: Independent Target Bounding-Box Snap
  const boxLayerRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const scanLineRef = useRef<HTMLDivElement | null>(null);

  // Mutable tracking refs (zero React re-renders on pointermove)
  const pointerXRef = useRef(0);
  const pointerYRef = useRef(0);
  const pointerDirtyRef = useRef(false);
  const boxDirtyRef = useRef(false);
  const cursorActiveRef = useRef(false);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const boxVisibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(CV_HUD_MEDIA_QUERY);
    setEnabled(mql.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setEnabled(event.matches);
    };

    mql.addEventListener('change', handleChange);
    return () => {
      mql.removeEventListener('change', handleChange);
    };
  }, []);

  // Reset ONLY the bounding box on route changes (never hide the cursor crosshair/readout)
  useEffect(() => {
    activeTargetRef.current = null;
    boxVisibleRef.current = false;
    boxDirtyRef.current = false;

    if (boxRef.current) {
      gsap.killTweensOf(boxRef.current);
      gsap.set(boxRef.current, { opacity: 0 });
    }
    if (scanLineRef.current) {
      gsap.killTweensOf(scanLineRef.current);
      gsap.set(scanLineRef.current, { opacity: 0, y: 0 });
    }
  }, [pathname]);

  useEffect(() => {
    if (!enabled) return;

    const cursorLayer = cursorLayerRef.current;
    const crosshairH = crosshairHRef.current;
    const crosshairV = crosshairVRef.current;
    const crosshairCenter = crosshairCenterRef.current;
    const coordBadge = coordBadgeRef.current;
    const coordText = coordTextRef.current;

    const boxLayer = boxLayerRef.current;
    const box = boxRef.current;
    const labelEl = labelRef.current;
    const scanLine = scanLineRef.current;

    if (
      !cursorLayer ||
      !crosshairH ||
      !crosshairV ||
      !crosshairCenter ||
      !coordBadge ||
      !coordText ||
      !boxLayer ||
      !box ||
      !labelEl ||
      !scanLine
    ) {
      return;
    }

    // Scope GSAP strictly to the independent bounding-box tree (never touch cursorLayer)
    const ctx = gsap.context(() => {
      gsap.set(box, { opacity: 0, x: 0, y: 0, width: 0, height: 0 });
      gsap.set(scanLine, { opacity: 0, y: 0 });
    }, boxLayer);

    // Keep cursor HUD hidden only until first pointermove
    cursorLayer.style.opacity = '0';

    let badgeWidth = coordBadge.offsetWidth || 118;
    let badgeHeight = coordBadge.offsetHeight || 24;

    const getPaddedMetrics = (target: HTMLElement) => {
      const rect = target.getBoundingClientRect();
      return {
        x: rect.left - BOX_PADDING,
        y: rect.top - BOX_PADDING,
        width: rect.width + BOX_PADDING * 2,
        height: rect.height + BOX_PADDING * 2,
        rectTop: rect.top,
      };
    };

    const positionLabel = (rectTop: number) => {
      if (rectTop < LABEL_TOP_CLEARANCE) {
        labelEl.style.top = 'calc(100% + 3px)';
        labelEl.style.bottom = 'auto';
      } else {
        labelEl.style.top = 'auto';
        labelEl.style.bottom = 'calc(100% + 3px)';
      }
    };

    const triggerScanSweep = (boxHeight: number) => {
      gsap.fromTo(
        scanLine,
        { y: 0, opacity: 0.95 },
        {
          y: Math.max(boxHeight - 2, 0),
          opacity: 0,
          duration: 0.35,
          ease: SNAP_EASE,
          overwrite: true,
        },
      );
    };

    const unlockTarget = () => {
      if (!activeTargetRef.current && !boxVisibleRef.current) return;
      activeTargetRef.current = null;
      boxVisibleRef.current = false;

      // Fade ONLY the bounding-box container — never affects cursor crosshair/readout
      gsap.to(box, {
        opacity: 0,
        duration: 0.16,
        ease: SNAP_EASE,
        overwrite: true,
      });
      gsap.set(scanLine, { opacity: 0 });
    };

    const lockTarget = (target: HTMLElement) => {
      const detectLabel = target.getAttribute('data-cv-detect') ?? 'OBJECT';
      const { x, y, width, height, rectTop } = getPaddedMetrics(target);

      activeTargetRef.current = target;
      labelEl.textContent = `[DETECTED: ${detectLabel}]`;
      positionLabel(rectTop);

      if (!boxVisibleRef.current) {
        gsap.set(box, {
          x: x - 6,
          y: y - 6,
          width: width + 12,
          height: height + 12,
          opacity: 0,
        });
      }

      boxVisibleRef.current = true;

      gsap.to(box, {
        x,
        y,
        width,
        height,
        opacity: 1,
        duration: 0.22,
        ease: SNAP_EASE,
        overwrite: true,
      });

      triggerScanSweep(height);
    };

    const syncBoundingBox = () => {
      if (cursorActiveRef.current) {
        const underCursor = document.elementFromPoint(
          pointerXRef.current,
          pointerYRef.current,
        );
        const hoveredTarget =
          underCursor?.closest<HTMLElement>('[data-cv-detect]') ?? null;

        if (hoveredTarget !== activeTargetRef.current) {
          if (hoveredTarget) {
            lockTarget(hoveredTarget);
          } else {
            unlockTarget();
          }
          return;
        }
      }

      const target = activeTargetRef.current;
      if (!target || !target.isConnected) {
        unlockTarget();
        return;
      }

      const { x, y, width, height, rectTop } = getPaddedMetrics(target);
      positionLabel(rectTop);
      gsap.set(box, { x, y, width, height, opacity: 1, overwrite: true });
    };

    // Single frame-locked requestAnimationFrame loop for crosshair, X/Y badge & box sync
    let rafId = 0;

    const renderFrame = () => {
      if (pointerDirtyRef.current) {
        pointerDirtyRef.current = false;

        const x = pointerXRef.current;
        const y = pointerYRef.current;

        // Direct translate3d updates on the exact same frame — zero lag or desync
        crosshairH.style.transform = `translate3d(0, ${y}px, 0)`;
        crosshairV.style.transform = `translate3d(${x}px, 0, 0)`;
        crosshairCenter.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const flipLeft = x > window.innerWidth - EDGE_FLIP_X_THRESHOLD;
        const flipUp = y > window.innerHeight - EDGE_FLIP_Y_THRESHOLD;

        const badgeX = flipLeft
          ? Math.max(8, x - badgeWidth - CURSOR_OFFSET)
          : x + CURSOR_OFFSET;
        const badgeY = flipUp
          ? Math.max(8, y - badgeHeight - CURSOR_OFFSET)
          : y + CURSOR_OFFSET;

        coordBadge.style.transform = `translate3d(${badgeX}px, ${badgeY}px, 0)`;

        const xInt = Math.max(0, Math.round(x));
        const yInt = Math.max(0, Math.round(y));
        coordText.textContent = `X:${String(xInt).padStart(4, '0')} Y:${String(yInt).padStart(4, '0')}`;
      }

      if (boxDirtyRef.current) {
        boxDirtyRef.current = false;
        syncBoundingBox();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    // Single passive window pointermove listener handles both cursor HUD & target detection
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;

      pointerXRef.current = event.clientX;
      pointerYRef.current = event.clientY;
      pointerDirtyRef.current = true;

      if (!cursorActiveRef.current) {
        cursorActiveRef.current = true;
      }
      if (cursorLayer.style.opacity !== '1') {
        cursorLayer.style.opacity = '1';
      }

      const rawTarget = event.target instanceof Element ? event.target : null;
      const detectedTarget =
        rawTarget?.closest<HTMLElement>('[data-cv-detect]') ?? null;

      if (detectedTarget !== activeTargetRef.current) {
        if (detectedTarget) {
          lockTarget(detectedTarget);
        } else {
          unlockTarget();
        }
      }
    };

    const handleViewportLeave = () => {
      cursorActiveRef.current = false;
      cursorLayer.style.opacity = '0';
      unlockTarget();
    };

    const handleScrollOrResize = () => {
      if (cursorActiveRef.current) {
        pointerDirtyRef.current = true;
      }
      if (activeTargetRef.current || cursorActiveRef.current) {
        boxDirtyRef.current = true;
      }
    };

    const handleResize = () => {
      badgeWidth = coordBadge.offsetWidth || 118;
      badgeHeight = coordBadge.offsetHeight || 24;
      handleScrollOrResize();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener(
      'pointerleave',
      handleViewportLeave,
    );
    window.addEventListener('blur', handleViewportLeave);
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener(
        'pointerleave',
        handleViewportLeave,
      );
      window.removeEventListener('blur', handleViewportLeave);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleResize);

      gsap.killTweensOf([box, scanLine]);
      activeTargetRef.current = null;
      boxVisibleRef.current = false;
      cursorActiveRef.current = false;
      pointerDirtyRef.current = false;
      boxDirtyRef.current = false;
      ctx.revert();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {/* SIBLING TREE 1: Decoupled Cursor Crosshair + X/Y Coordinate Readout */}
      <div
        ref={cursorLayerRef}
        className="fixed inset-0 pointer-events-none opacity-0 transition-opacity duration-100"
      >
        {/* Full-span horizontal crosshair line */}
        <div
          ref={crosshairHRef}
          className="fixed top-0 left-0 right-0 h-[1px] bg-mint/30 will-change-transform"
        />

        {/* Full-span vertical crosshair line */}
        <div
          ref={crosshairVRef}
          className="fixed top-0 bottom-0 left-0 w-[1px] bg-mint/30 will-change-transform"
        />

        {/* Center reticle marker locked to crosshair intersection */}
        <div
          ref={crosshairCenterRef}
          className="fixed top-0 left-0 -ml-[5px] -mt-[5px] w-[10px] h-[10px] border border-mint will-change-transform"
        />

        {/* Edge-aware X/Y coordinate badge (zero CSS transition on transform, crisp in both modes) */}
        <div
          ref={coordBadgeRef}
          className="fixed top-0 left-0 bg-[#09090B] text-mint border border-mint/90 px-1.5 py-1 font-mono text-[11px] leading-none font-bold tracking-wider tabular-nums whitespace-nowrap shadow-[2px_2px_0_rgba(45,212,191,0.35)] will-change-transform"
        >
          <span ref={coordTextRef}>X:0000 Y:0000</span>
        </div>
      </div>

      {/* SIBLING TREE 2: Decoupled Target Bounding-Box Snap Layer */}
      <div ref={boxLayerRef} className="fixed inset-0 pointer-events-none">
        <div
          ref={boxRef}
          className="fixed top-0 left-0 opacity-0 border border-dashed border-[#2DD4BF]/45 will-change-transform"
        >
          {/* YOLO Detection Label Tag — always jet-black text on Mint */}
          <div
            ref={labelRef}
            className="absolute -left-[2px] bottom-[calc(100%+3px)] bg-mint text-on-mint border border-[#09090B] px-2 py-1 font-mono text-[11px] leading-none font-bold uppercase tracking-wide whitespace-nowrap"
          />

          {/* 4 Thick (3px) Mint L-Shaped Corner Brackets */}
          <span className="absolute -top-[2px] -left-[2px] w-4 h-4 border-t-[3px] border-l-[3px] border-mint" />
          <span className="absolute -top-[2px] -right-[2px] w-4 h-4 border-t-[3px] border-r-[3px] border-mint" />
          <span className="absolute -bottom-[2px] -left-[2px] w-4 h-4 border-b-[3px] border-l-[3px] border-mint" />
          <span className="absolute -bottom-[2px] -right-[2px] w-4 h-4 border-b-[3px] border-r-[3px] border-mint" />

          {/* Fast Horizontal Mint Scan-Line Sweep */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              ref={scanLineRef}
              className="absolute left-0 right-0 top-0 h-[2px] bg-mint opacity-0 shadow-[0_0_12px_rgba(45,212,191,0.9)] will-change-transform"
            >
              <div className="absolute bottom-full left-0 right-0 h-8 bg-gradient-to-t from-mint/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
