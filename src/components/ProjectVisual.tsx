import type { ProjectSlug } from '../data/projects';

interface ProjectVisualProps {
  readonly variant: ProjectSlug;
  readonly alt: string;
  readonly mode?: 'card' | 'detail';
}

export function ProjectVisual({
  variant,
  alt,
  mode = 'card',
}: ProjectVisualProps) {
  const isDetail = mode === 'detail';

  if (variant === 'derivo') {
    return (
      <svg
        viewBox={isDetail ? '0 0 800 320' : '0 0 400 140'}
        className="w-full h-auto max-h-full block"
        role="img"
        aria-label={alt}
      >
        {isDetail ? (
          <>
            <line x1="0" y1="240" x2="800" y2="240" stroke="#3F3F46" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="200" y1="32" x2="200" y2="300" stroke="#3F3F46" strokeWidth="1" strokeDasharray="4 8" />
            <line x1="560" y1="32" x2="560" y2="300" stroke="#3F3F46" strokeWidth="1" strokeDasharray="4 8" />

            <rect x="88" y="64" width="236" height="196" fill="none" stroke="#2DD4BF" strokeWidth="2.5" />
            <rect x="88" y="42" width="132" height="22" fill="#2DD4BF" />
            <text x="96" y="57" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
              forklift 0.92
            </text>

            <rect x="376" y="88" width="112" height="142" fill="none" stroke="#2DD4BF" strokeWidth="2.5" />
            <rect x="376" y="66" width="144" height="22" fill="#2DD4BF" />
            <text x="384" y="81" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
              safety_vest 0.89
            </text>

            <rect x="536" y="138" width="184" height="122" fill="none" stroke="#F6F5F0" strokeWidth="2" />
            <rect x="536" y="116" width="146" height="22" fill="#F6F5F0" />
            <text x="544" y="131" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
              pallet_jack 0.84
            </text>
          </>
        ) : (
          <>
            <line x1="0" y1="108" x2="400" y2="108" stroke="#3F3F46" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="120" y1="12" x2="120" y2="132" stroke="#3F3F46" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="280" y1="12" x2="280" y2="132" stroke="#3F3F46" strokeWidth="1" strokeDasharray="3 5" />

            <rect x="28" y="28" width="126" height="94" fill="none" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="28" y="14" width="84" height="14" fill="#2DD4BF" />
            <text x="32" y="24" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              forklift 0.92
            </text>

            <rect x="176" y="42" width="76" height="72" fill="none" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="176" y="28" width="96" height="14" fill="#2DD4BF" />
            <text x="180" y="38" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              safety_vest 0.89
            </text>

            <rect x="276" y="64" width="96" height="58" fill="none" stroke="#F6F5F0" strokeWidth="1.75" />
            <rect x="276" y="50" width="92" height="14" fill="#F6F5F0" />
            <text x="280" y="60" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
              pallet_jack 0.84
            </text>
          </>
        )}
      </svg>
    );
  }

  if (variant === 'urgenly') {
    return (
      <div
        className={`w-full flex flex-col justify-center ${isDetail ? 'gap-4 max-w-2xl mx-auto' : 'gap-2 my-1'}`}
        role="img"
        aria-label={alt}
      >
        <div className="border border-[#3F3F46] px-3 py-2 flex items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-on-preview truncate">
            #TKT-4092 · PAYMENT API TIMEOUT
          </span>
          <span className="font-mono text-mono-sm bg-mint text-on-mint px-2 py-0.5 font-bold tabular-nums shrink-0">
            P1 · 0.96
          </span>
        </div>
        <div className="border border-[#3F3F46] px-3 py-2 flex items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-on-preview truncate">
            #TKT-4093 · SSO TOKEN EXPIRY
          </span>
          <span className="font-mono text-mono-sm border border-on-preview text-on-preview px-2 py-0.5 tabular-nums shrink-0">
            P2 · 0.89
          </span>
        </div>
        {isDetail && (
          <div className="border border-[#3F3F46] px-3 py-2 flex items-center justify-between gap-2">
            <span className="font-mono text-mono-sm text-on-preview truncate">
              #TKT-4094 · EXPORT CSV COLUMN ORDER
            </span>
            <span className="font-mono text-mono-sm border border-[#3F3F46] text-[#D5DBE3] px-2 py-0.5 tabular-nums shrink-0">
              P3 · 0.91
            </span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'cctv-vehicle-counting') {
    return (
      <svg
        viewBox={isDetail ? '0 0 800 320' : '0 0 400 140'}
        className="w-full h-auto max-h-full block"
        role="img"
        aria-label={alt}
      >
        {isDetail ? (
          <>
            <line x1="40" y1="216" x2="760" y2="216" stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="10 6" />
            <text x="588" y="206" fill="#2DD4BF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              TRIPWIRE_LINE_01
            </text>

            <rect x="92" y="72" width="188" height="120" fill="none" stroke="#2DD4BF" strokeWidth="2.5" />
            <rect x="92" y="48" width="118" height="24" fill="#2DD4BF" />
            <text x="100" y="64" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
              CAR #14 · 0.94
            </text>

            <rect x="378" y="46" width="256" height="162" fill="none" stroke="#F6F5F0" strokeWidth="2.5" />
            <rect x="378" y="22" width="144" height="24" fill="#F6F5F0" />
            <text x="386" y="38" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
              TRUCK #19 · 0.89
            </text>

            <rect x="198" y="236" width="110" height="58" fill="none" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="198" y="218" width="110" height="18" fill="#2DD4BF" />
            <text x="204" y="231" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
              MOTO #22 · 0.87
            </text>
          </>
        ) : (
          <>
            <line x1="20" y1="92" x2="380" y2="92" stroke="#2DD4BF" strokeWidth="1.75" strokeDasharray="6 4" />

            <rect x="44" y="30" width="96" height="54" fill="none" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="44" y="16" width="66" height="14" fill="#2DD4BF" />
            <text x="48" y="26" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              CAR 0.94
            </text>

            <rect x="196" y="22" width="132" height="78" fill="none" stroke="#F6F5F0" strokeWidth="2" />
            <rect x="196" y="8" width="76" height="14" fill="#F6F5F0" />
            <text x="200" y="18" fill="#09090B" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              TRUCK 0.89
            </text>
          </>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox={isDetail ? '0 0 800 320' : '0 0 400 140'}
      className="w-full h-auto max-h-full block"
      role="img"
      aria-label={alt}
    >
      {isDetail ? (
        <>
          <line x1="40" y1="276" x2="760" y2="276" stroke="#3F3F46" strokeWidth="1.5" />
          <line x1="40" y1="196" x2="760" y2="196" stroke="#3F3F46" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="40" y1="116" x2="760" y2="116" stroke="#3F3F46" strokeWidth="1" strokeDasharray="4 6" />

          <rect x="64" y="184" width="68" height="92" fill="#3F3F46" />
          <rect x="156" y="148" width="68" height="128" fill="#3F3F46" />
          <rect x="248" y="122" width="68" height="154" fill="#D5DBE3" />
          <rect x="340" y="90" width="68" height="186" fill="#2DD4BF" />
          <rect x="432" y="68" width="68" height="208" fill="#2DD4BF" />
          <rect x="524" y="54" width="68" height="222" fill="#2DD4BF" />
          <rect x="616" y="38" width="68" height="238" fill="#2DD4BF" />

          <text x="64" y="298" fill="#D5DBE3" fontFamily="JetBrains Mono, monospace" fontSize="11">50K</text>
          <text x="248" y="298" fill="#D5DBE3" fontFamily="JetBrains Mono, monospace" fontSize="11">200K</text>
          <text x="432" y="298" fill="#2DD4BF" fontFamily="JetBrains Mono, monospace" fontSize="11">350K</text>
          <text x="616" y="298" fill="#2DD4BF" fontFamily="JetBrains Mono, monospace" fontSize="11">500K</text>
        </>
      ) : (
        <>
          <rect x="24" y="76" width="32" height="48" fill="#3F3F46" />
          <rect x="72" y="58" width="32" height="66" fill="#3F3F46" />
          <rect x="120" y="46" width="32" height="78" fill="#D5DBE3" />
          <rect x="168" y="32" width="32" height="92" fill="#2DD4BF" />
          <rect x="216" y="24" width="32" height="100" fill="#2DD4BF" />
          <rect x="264" y="18" width="32" height="106" fill="#2DD4BF" />
          <rect x="312" y="12" width="32" height="112" fill="#2DD4BF" />
        </>
      )}
    </svg>
  );
}
