/**
 * EngineeringOverlay
 * ------------------
 * Purely decorative SVG / HTML blueprint annotations — hero upper-right.
 * pointer-events-none · aria-hidden · z-[2] · hidden on mobile (lg:block)
 * Respects prefers-reduced-motion for all animations.
 *
 * SVG coordinate space: viewBox "0 0 1000 600" with xMidYMid slice.
 * Safe decoration zone: x 600–970 · y 15–340
 * Person face/hands:    x 720–920 · y 310–520  — kept fully clear
 */

export default function EngineeringOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] hidden lg:block"
    >
      {/* ── Keyframes ─────────────────────────────────────────────── */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .aa-pulse   { animation: aa-pulse  3.4s ease-in-out infinite; }
          .aa-pulse2  { animation: aa-pulse  5.2s ease-in-out infinite; animation-delay: 1.1s; }
          .aa-drift   { animation: aa-drift  9s   ease-in-out infinite; }
          .aa-drift2  { animation: aa-drift  11s  ease-in-out infinite; animation-delay: 2s; }
          .aa-drift3  { animation: aa-drift  10s  ease-in-out infinite; animation-delay: 4s; }
        }
        @keyframes aa-pulse {
          0%, 100% { opacity: 0.28; }
          50%       { opacity: 0.72; }
        }
        @keyframes aa-drift {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-5px); }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════
          SVG LAYER — full section canvas
      ═══════════════════════════════════════════════════════════ */}
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Fine dot matrix */}
          <pattern id="aa-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.85" fill="#08065B" opacity="0.28" />
          </pattern>
          {/* Thin engineering grid */}
          <pattern id="aa-grid" x="0" y="0" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M38 0 L0 0 0 38" fill="none" stroke="#08065B" strokeWidth="0.3" opacity="0.18" />
          </pattern>
        </defs>

        {/* ── Dot-matrix field ── upper-right quadrant ── */}
        <rect x="610" y="12" width="340" height="210" fill="url(#aa-dots)" opacity="0.75" />

        {/* ── Thin engineering grid ── overlaid on dots ── */}
        <rect x="690" y="12" width="280" height="155" fill="url(#aa-grid)" opacity="0.9" />

        {/* ════════════════════════════════════════════════
            MEASUREMENT FRAME — outer bounding rails
        ════════════════════════════════════════════════ */}
        {/* Top rail */}
        <line x1="618" y1="30" x2="955" y2="30"
          stroke="#08065B" strokeWidth="0.7" opacity="0.32" />
        {/* Right rail */}
        <line x1="955" y1="30" x2="955" y2="310"
          stroke="#08065B" strokeWidth="0.7" opacity="0.32" />

        {/* Corner ticks */}
        <line x1="618" y1="23" x2="618" y2="37" stroke="#08065B" strokeWidth="1" opacity="0.4" />
        <line x1="955" y1="23" x2="955" y2="37" stroke="#08065B" strokeWidth="1" opacity="0.4" />
        <line x1="948" y1="310" x2="962" y2="310" stroke="#08065B" strokeWidth="1" opacity="0.4" />

        {/* Top dimension arrow */}
        <line x1="626" y1="20" x2="947" y2="20"
          stroke="#08065B" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.22" />
        <path d="M630 17 L626 20 L630 23" stroke="#08065B" strokeWidth="0.6" fill="none" opacity="0.3" />
        <path d="M943 17 L947 20 L943 23" stroke="#08065B" strokeWidth="0.6" fill="none" opacity="0.3" />

        {/* ════════════════════════════════════════════════
            COMPACT INSTRUMENT CIRCLE — top-right corner
            Intentionally small so it doesn't dominate.
        ════════════════════════════════════════════════ */}
        {/* Outer ring */}
        <circle cx="895" cy="82" r="52"
          fill="none" stroke="#08065B" strokeWidth="0.6" opacity="0.18"
          className="aa-pulse2"
        />
        {/* Inner ring */}
        <circle cx="895" cy="82" r="34"
          fill="none" stroke="#08065B" strokeWidth="0.5" opacity="0.14"
        />
        {/* Cross-hair — clipped to rings */}
        <line x1="895" y1="30" x2="895" y2="134"
          stroke="#08065B" strokeWidth="0.4" strokeDasharray="3 4" opacity="0.15" />
        <line x1="843" y1="82" x2="947" y2="82"
          stroke="#08065B" strokeWidth="0.4" strokeDasharray="3 4" opacity="0.15" />
        {/* Centre node — green, pulsing */}
        <circle cx="895" cy="82" r="3"
          fill="#098305" opacity="0.55"
          className="aa-pulse"
        />
        {/* 4 quadrant tick marks on inner ring */}
        <line x1="895" y1="48" x2="895" y2="55" stroke="#08065B" strokeWidth="0.7" opacity="0.3" />
        <line x1="895" y1="109" x2="895" y2="116" stroke="#08065B" strokeWidth="0.7" opacity="0.3" />
        <line x1="861" y1="82" x2="868" y2="82" stroke="#08065B" strokeWidth="0.7" opacity="0.3" />
        <line x1="922" y1="82" x2="929" y2="82" stroke="#08065B" strokeWidth="0.7" opacity="0.3" />

        {/* ════════════════════════════════════════════════
            CIRCUIT PATHS — orthogonal connections
        ════════════════════════════════════════════════ */}
        {/* Path A — from left entry → first junction */}
        <path d="M 638 62 L 682 62 L 682 100 L 724 100"
          fill="none" stroke="#08065B" strokeWidth="0.9" opacity="0.28"
          strokeLinecap="round" strokeLinejoin="round"
        />
        {/* Path B — top to instrument circle */}
        <path d="M 843 42 L 843 62 L 860 62"
          fill="none" stroke="#08065B" strokeWidth="0.8" opacity="0.25"
          strokeLinecap="round" strokeLinejoin="round"
        />
        {/* Path C — instrument circle → downward branch */}
        <path d="M 895 134 L 895 180 L 858 180 L 858 218"
          fill="none" stroke="#08065B" strokeWidth="0.8" opacity="0.22"
          strokeLinecap="round" strokeLinejoin="round"
        />
        {/* Path D — right rail branch */}
        <path d="M 930 82 L 955 82"
          fill="none" stroke="#08065B" strokeWidth="0.7" opacity="0.22"
          strokeLinecap="round"
        />

        {/* ── Junction nodes ── */}
        <circle cx="682" cy="62"  r="2.2" fill="#08065B" opacity="0.35" />
        <circle cx="682" cy="100" r="2.2" fill="#08065B" opacity="0.35" />
        {/* Orange accent node */}
        <circle cx="724" cy="100" r="3"   fill="#F56A0A" opacity="0.55" className="aa-pulse" />
        <circle cx="843" cy="62"  r="2.2" fill="#08065B" opacity="0.32" />
        <circle cx="858" cy="218" r="2.5" fill="#098305" opacity="0.45" />
        <circle cx="955" cy="82"  r="2.2" fill="#08065B" opacity="0.32" />

        {/* ════════════════════════════════════════════════
            DOWNWARD CONNECTOR LINES
            Link diagram → robot subject below.
            Stop at y≈340 — well above person (~y 310+).
        ════════════════════════════════════════════════ */}
        {/* Connector 1 — from orange node downward */}
        <path d="M 724 100 L 724 160 L 696 160 L 696 300 L 668 300 L 668 338"
          fill="none" stroke="#F56A0A" strokeWidth="0.7" opacity="0.22"
          strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 4"
        />
        {/* Terminal node */}
        <circle cx="668" cy="338" r="2.5" fill="#F56A0A" opacity="0.35" />
        {/* Bracket mark at terminus */}
        <path d="M 660 332 L 660 344 M 660 338 L 668 338"
          stroke="#F56A0A" strokeWidth="0.6" opacity="0.3" strokeLinecap="round"
        />

        {/* Connector 2 — from green node downward */}
        <path d="M 858 218 L 858 270 L 820 270 L 820 320"
          fill="none" stroke="#098305" strokeWidth="0.7" opacity="0.2"
          strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 4"
        />
        <circle cx="820" cy="320" r="2" fill="#098305" opacity="0.32" />

        {/* Connector 3 — right-rail lead-down */}
        <path d="M 955 160 L 955 290 L 930 290"
          fill="none" stroke="#08065B" strokeWidth="0.6" opacity="0.18"
          strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4"
        />
        <circle cx="930" cy="290" r="2" fill="#08065B" opacity="0.28" />

        {/* ════════════════════════════════════════════════
            MEASUREMENT TICKS — right rail
        ════════════════════════════════════════════════ */}
        {[60, 100, 140, 180, 220, 260, 300].map((y) => (
          <line key={y}
            x1="951" y1={y} x2="959" y2={y}
            stroke="#08065B" strokeWidth="0.6" opacity="0.28"
          />
        ))}
        {/* Labels — now readable */}
        <text x="963" y="63"  fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">A1</text>
        <text x="963" y="103" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">A2</text>
        <text x="963" y="143" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">A3</text>
        <text x="963" y="183" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">A4</text>
        <text x="963" y="223" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">A5</text>
        <text x="963" y="263" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">B1</text>
        <text x="963" y="303" fontSize="6.5" fill="#08065B" opacity="0.5" fontFamily="monospace">B2</text>

        {/* ════════════════════════════════════════════════
            SMALL REFERENCE GEOMETRY
        ════════════════════════════════════════════════ */}
        {/* Reference square at path entry */}
        <rect x="625" y="51" width="13" height="13"
          fill="none" stroke="#08065B" strokeWidth="0.7" opacity="0.3" />
        <circle cx="631.5" cy="57.5" r="1.5" fill="#08065B" opacity="0.3" />

        {/* Orange reference square — upper area */}
        <rect x="830" y="30" width="9" height="9"
          fill="none" stroke="#F56A0A" strokeWidth="0.7" opacity="0.38" />

        {/* Triangle wireframe — instrument area */}
        <path d="M 755 48 L 772 76 L 738 76 Z"
          fill="none" stroke="#098305" strokeWidth="0.7" opacity="0.25" />
        <circle cx="755" cy="48" r="1.5" fill="#098305" opacity="0.4" />
        <circle cx="772" cy="76" r="1.5" fill="#098305" opacity="0.4" />
        <circle cx="738" cy="76" r="1.5" fill="#098305" opacity="0.4" />

        {/* Top-right corner bracket */}
        <path d="M 970 15 L 985 15 L 985 38"
          fill="none" stroke="#08065B" strokeWidth="0.8" opacity="0.25"
          strokeLinecap="square"
        />
        <path d="M 970 15 L 970 38"
          fill="none" stroke="#08065B" strokeWidth="0.4" opacity="0.15"
        />
      </svg>

      {/* ═══════════════════════════════════════════════════════════
          HTML ANNOTATION LABELS
          Positioned in the upper-right empty zone.
          Left border acts as the visual divider instead of underline.
      ═══════════════════════════════════════════════════════════ */}

      {/* ── Label 01 — RESEARCH ── left of empty zone ── */}
      <div
        className="aa-drift absolute"
        style={{ top: "8%", left: "61%" }}
      >
        <div className="flex items-stretch gap-2.5">
          {/* Left accent bar */}
          <div className="w-[2px] rounded-full bg-[#F56A0A]" style={{ opacity: 0.7 }} />
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#08065B]"
              style={{ opacity: 0.78 }}>
              Research
            </p>
            <p className="font-mono text-[9px] tracking-[0.08em] text-[#5A5A72]"
              style={{ opacity: 0.62 }}>
              / 01 &nbsp;·&nbsp; Applied Research
            </p>
          </div>
        </div>
      </div>

      {/* ── Label 02 — PROTOTYPING ── upper-right ── */}
      <div
        className="aa-drift2 absolute"
        style={{ top: "5%", left: "80%" }}
      >
        <div className="flex items-stretch gap-2.5">
          <div className="w-[2px] rounded-full bg-[#098305]" style={{ opacity: 0.65 }} />
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#08065B]"
              style={{ opacity: 0.75 }}>
              Prototyping
            </p>
            <p className="font-mono text-[9px] tracking-[0.08em] text-[#5A5A72]"
              style={{ opacity: 0.6 }}>
              / 02 &nbsp;·&nbsp; Concept to Prototype
            </p>
          </div>
        </div>
      </div>

      {/* ── Label 03 — ENGINEERING ── mid zone ── */}
      <div
        className="aa-drift3 absolute"
        style={{ top: "32%", left: "63%" }}
      >
        <div className="flex items-stretch gap-2.5">
          <div className="w-[2px] rounded-full bg-[#08065B]" style={{ opacity: 0.45 }} />
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#08065B]"
              style={{ opacity: 0.68 }}>
              Engineering
            </p>
            <p className="font-mono text-[9px] tracking-[0.08em] text-[#5A5A72]"
              style={{ opacity: 0.55 }}>
              / 03 &nbsp;·&nbsp; Practical Solutions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
