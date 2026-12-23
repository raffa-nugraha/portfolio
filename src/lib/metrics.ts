export type MetricSegment =
  | { readonly type: 'text'; readonly value: string }
  | {
      readonly type: 'number';
      readonly raw: string;
      readonly target: number;
      readonly decimals: number;
      readonly suffix: string;
    };

/**
 * Splits a metric string into static text and animatable numeric KPI tokens.
 *
 * Matches numeric highlights such as:
 * - Percentages / unit-suffixed numbers: 91.67%, 56.8%, 15.9%, 100%, 500K, 1.8s
 * - Numerator of score ratios: 22 in 22/22 (preserving /22 as static text)
 * - Standalone decimal metrics: 0.791 in 0.791 mAP50-95, 40.9 in -40.9 pts
 *
 * Intentionally ignores version/model tokens like YOLOv8s-Worldv2, mAP50-95, or zero values (0 ms).
 */
const KPI_NUMBER_PATTERN =
  /(?<![A-Za-z0-9.])(?:(\d+(?:\.\d+)?)(%|K\b|s\b)|(\d+)(?=\/\d+)|(\d+\.\d+)(?=\s|$))/g;

export function parseMetricSegments(text: string): readonly MetricSegment[] {
  const segments: MetricSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(KPI_NUMBER_PATTERN)) {
    const matchIndex = match.index ?? 0;
    const fullMatch = match[0];

    const unitNumber = match[1];
    const unitSuffix = match[2] ?? '';
    const ratioNumber = match[3];
    const decimalNumber = match[4];

    const numberStr = unitNumber ?? ratioNumber ?? decimalNumber;
    if (!numberStr) continue;

    const target = Number.parseFloat(numberStr);
    if (!Number.isFinite(target) || target === 0) continue;

    if (matchIndex > lastIndex) {
      segments.push({
        type: 'text',
        value: text.slice(lastIndex, matchIndex),
      });
    }

    const decimalIdx = numberStr.indexOf('.');
    const decimals = decimalIdx >= 0 ? numberStr.length - decimalIdx - 1 : 0;

    segments.push({
      type: 'number',
      raw: fullMatch,
      target,
      decimals,
      suffix: unitSuffix,
    });

    lastIndex = matchIndex + fullMatch.length;
  }

  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      value: text.slice(lastIndex),
    });
  }

  return segments;
}

export function formatMetricNumber(value: number, decimals: number): string {
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}
