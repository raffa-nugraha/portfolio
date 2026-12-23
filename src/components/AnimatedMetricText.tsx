import { useEffect, useMemo, useRef } from 'react';
import { gsap, MOTION_SAFE_QUERY, SNAP_EASE } from '../lib/gsap';
import { formatMetricNumber, parseMetricSegments } from '../lib/metrics';

interface AnimatedMetricTextProps {
  readonly text: string;
  readonly className?: string;
}

export function AnimatedMetricText({
  text,
  className,
}: AnimatedMetricTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const segments = useMemo(() => parseMetricSegments(text), [text]);
  const hasAnimatableNumber = useMemo(
    () => segments.some((segment) => segment.type === 'number'),
    [segments],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasAnimatableNumber) return;

    const mm = gsap.matchMedia();

    mm.add(
      MOTION_SAFE_QUERY,
      () => {
        const numberNodes = container.querySelectorAll<HTMLElement>(
          '[data-metric-target]',
        );
        if (numberNodes.length === 0) return;

        const targets = Array.from(numberNodes).map((node) => ({
          node,
          target: Number.parseFloat(node.dataset.metricTarget ?? '0'),
          decimals: Number.parseInt(node.dataset.metricDecimals ?? '0', 10),
          suffix: node.dataset.metricSuffix ?? '',
          raw: node.dataset.metricRaw ?? '',
        }));

        const progress = { ratio: 0 };

        // Initialize visual counters to 0 before entering the viewport
        for (const item of targets) {
          item.node.textContent = `${formatMetricNumber(0, item.decimals)}${item.suffix}`;
        }

        gsap.to(progress, {
          ratio: 1,
          duration: 0.9,
          ease: SNAP_EASE,
          onUpdate: () => {
            for (const item of targets) {
              const current = item.target * progress.ratio;
              item.node.textContent = `${formatMetricNumber(current, item.decimals)}${item.suffix}`;
            }
          },
          onComplete: () => {
            for (const item of targets) {
              item.node.textContent = item.raw;
            }
          },
          scrollTrigger: {
            trigger: container,
            start: 'top 92%',
            once: true,
          },
        });

        return () => {
          for (const item of targets) {
            item.node.textContent = item.raw;
          }
        };
      },
      container,
    );

    return () => {
      mm.revert();
    };
  }, [hasAnimatableNumber, text]);

  if (!hasAnimatableNumber) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {segments.map((segment, index) =>
          segment.type === 'text' ? (
            <span key={index}>{segment.value}</span>
          ) : (
            <span
              key={index}
              className="tabular-nums"
              data-metric-target={segment.target}
              data-metric-decimals={segment.decimals}
              data-metric-suffix={segment.suffix}
              data-metric-raw={segment.raw}
            >
              {segment.raw}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
