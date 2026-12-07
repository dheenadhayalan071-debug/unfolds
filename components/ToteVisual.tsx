import type { PrintKind } from "@/lib/products";

// Original SVG tote-bag renderer. Each product's print is unique vector
// artwork drawn here — replace with real photography in /public/images
// when product shoots are available (see README).

function Print({ kind, accent }: { kind: PrintKind; accent: string }) {
  const ink = "#111111";
  switch (kind) {
    case "character":
      return (
        <g>
          <circle cx="100" cy="118" r="34" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="88" cy="110" r="4" fill={ink} />
          <circle cx="112" cy="110" r="4" fill={ink} />
          <path d="M88 128 Q100 138 112 128" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M100 84 L100 66 M100 66 Q88 56 78 62 M100 66 Q112 56 122 62" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="100" y="172" textAnchor="middle" fontSize="11" letterSpacing="3" fill={ink} fontFamily="sans-serif" fontWeight="700">UNEXPECTED</text>
        </g>
      );
    case "orbit":
      return (
        <g stroke={ink} fill="none" strokeWidth="2.5">
          <circle cx="100" cy="115" r="14" fill={accent} stroke="none" />
          <ellipse cx="100" cy="115" rx="52" ry="24" transform="rotate(-18 100 115)" />
          <ellipse cx="100" cy="115" rx="52" ry="24" transform="rotate(38 100 115)" stroke={accent} />
          <circle cx="140" cy="92" r="6" fill={ink} stroke="none" />
          <circle cx="58" cy="140" r="4" fill={accent} stroke="none" />
        </g>
      );
    case "bloom":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const x = 55 + (i % 4) * 30, y = 88 + Math.floor(i / 4) * 44;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-9" rx="5" ry="9" fill={i % 2 ? accent : "#B7A895"} transform={`rotate(${a})`} />
                ))}
                <circle r="3.5" fill={ink} />
              </g>
            );
          })}
        </g>
      );
    case "moon":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={60 + i * 20} cy="112" r="9" fill={i === 2 ? accent : "none"} stroke={ink} strokeWidth="2.5" />
          ))}
          <path d="M60 140 H140" stroke={ink} strokeWidth="2" strokeDasharray="4 5" />
          <text x="100" y="162" textAnchor="middle" fontSize="10" letterSpacing="3" fill={ink} fontFamily="sans-serif" fontWeight="700">AFTER HOURS</text>
        </g>
      );
    case "wave":
      return (
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M52 ${92 + i * 16} q12 -14 24 0 t24 0 t24 0 t24 0`} stroke={i % 2 ? accent : ink} />
          ))}
        </g>
      );
    case "type":
      return (
        <g fontFamily="sans-serif" fontWeight="800" fill={ink}>
          <text x="100" y="104" textAnchor="middle" fontSize="22" letterSpacing="1">UNFOLDS</text>
          <path d="M64 116 H136" stroke={accent} strokeWidth="3" />
          <text x="100" y="134" textAnchor="middle" fontSize="7" letterSpacing="2">PRINTED IN SMALL BATCHES</text>
        </g>
      );
    case "grid":
      return (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}-${c}`} transform={`translate(${66 + c * 34} ${86 + r * 34})`}>
                <rect x="-14" y="-14" width="28" height="28" fill="none" stroke={ink} strokeWidth="2" />
                <circle cx="-4" cy="-3" r="2.4" fill={ink} />
                <circle cx="4" cy="-3" r="2.4" fill={ink} />
                <path d={`M-6 ${4 + (r + c) % 3 * 2} Q0 ${9 + (r + c) % 3 * 2} 6 ${4 + (r + c) % 3 * 2}`} stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </g>
            ))
          )}
        </g>
      );
    case "glance":
      return (
        <g stroke={ink} fill="none" strokeWidth="2.6" strokeLinecap="round">
          <path d="M58 108 Q78 89 98 108 Q78 127 58 108" />
          <path d="M102 108 Q122 89 142 108 Q122 127 102 108" />
          <circle cx="78" cy="108" r="5.5" fill={ink} stroke="none" />
          <circle cx="122" cy="108" r="5.5" fill={accent} stroke="none" />
          <path d="M66 132 Q100 145 134 132" stroke={accent} strokeWidth="2.2" />
        </g>
      );
    case "zigzag":
      return (
        <g fill="none" strokeLinecap="square">
          <path d="M64 78 L96 112 L76 114 L110 148" stroke={ink} strokeWidth="9" strokeLinejoin="miter" />
          <path d="M64 78 L96 112 L76 114 L110 148" stroke={accent} strokeWidth="3" strokeDasharray="7 9" />
          <path d="M112 76 H142 M112 86 H132" stroke={ink} strokeWidth="2.6" />
        </g>
      );
    case "cup":
      return (
        <g stroke={ink} fill="none" strokeWidth="2.6" strokeLinecap="round">
          <path d="M76 104 H120 V140 Q120 148 112 148 H84 Q76 148 76 140 Z" />
          <path d="M120 112 Q138 112 138 126 Q138 140 120 140" />
          <path d="M88 94 Q84 86 90 78 M102 94 Q98 86 104 78" stroke={accent} strokeWidth="2.4" />
          <path d="M78 118 H118" stroke={accent} strokeWidth="2.4" />
        </g>
      );
    case "tape":
      return (
        <g>
          <rect x="54" y="88" width="92" height="48" rx="5" fill="none" stroke={ink} strokeWidth="2.6" />
          <circle cx="78" cy="112" r="10" fill="none" stroke={ink} strokeWidth="2.2" />
          <circle cx="122" cy="112" r="10" fill="none" stroke={ink} strokeWidth="2.2" />
          <rect x="88" y="100" width="24" height="10" fill={accent} opacity="0.85" />
          <text x="100" y="130" textAnchor="middle" fontSize="7" letterSpacing="2.4" fill={ink} fontFamily="sans-serif" fontWeight="700">SIDE B</text>
        </g>
      );
    case "sun":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <line
              key={i}
              x1="100"
              y1="88"
              x2="100"
              y2="66"
              stroke={ink}
              strokeWidth="2.6"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 100 112)`}
            />
          ))}
          <circle cx="100" cy="112" r="15" fill={accent} />
          <circle cx="100" cy="112" r="6" fill={ink} opacity="0.8" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="82" cy="100" r="26" fill={accent} opacity="0.85" />
          <circle cx="118" cy="122" r="20" fill="#777B62" opacity="0.8" />
          <circle cx="112" cy="96" r="13" fill="#B7A895" opacity="0.9" />
          <path d="M52 140 Q100 118 148 140" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
  }
}

export default function ToteVisual({ print, accent, color = "Natural", className = "", blank = false }: { print: PrintKind; accent: string; color?: string; className?: string; blank?: boolean }) {
  const bag = color === "Black" ? "#292929" : color === "Sand" ? "#D9CDB8" : "#F3F0E9";
  const seam = color === "Black" ? "#111111" : "#B7A895";
  const printInk = color === "Black" ? "#F3F0E9" : undefined;
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Printed tote bag illustration" style={printInk ? { filter: "invert(0)" } : undefined}>
      <path d="M70 52 Q70 18 100 18 Q130 18 130 52" fill="none" stroke={seam} strokeWidth="5" />
      <rect x="48" y="50" width="104" height="150" rx="4" fill={bag} stroke={seam} strokeWidth="2" />
      <rect x="48" y="50" width="104" height="10" fill={seam} opacity="0.5" />
      {!blank && (
        <g style={printInk ? { opacity: 0.95 } : undefined}>
          <Print kind={print} accent={accent} />
        </g>
      )}
      <text x="100" y="192" textAnchor="middle" fontSize="7" letterSpacing="2.5" fill={color === "Black" ? "#B7A895" : "#777B62"} fontFamily="sans-serif" fontWeight="700">UNFOLDS</text>
    </svg>
  );
}

export function Mascot({ mood = "happy", className = "" }: { mood?: "happy" | "thinking" | "surprised" | "cool"; className?: string }) {
  // Original mascot — "The Unexpected". Name is configurable in lib/brand.ts.
  const mouth = mood === "surprised" ? "M88 132 Q100 146 112 132" : mood === "thinking" ? "M90 136 Q100 132 110 136" : mood === "cool" ? "M88 132 L112 132" : "M88 130 Q100 140 112 130";
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="UNFOLDS mascot">
      <circle cx="100" cy="100" r="62" fill="#F3F0E9" stroke="#111111" strokeWidth="4" />
      <path d="M100 38 L100 20 M100 20 Q86 8 74 16 M100 20 Q114 8 126 16" stroke="#111111" strokeWidth="4" fill="none" strokeLinecap="round" />
      {mood === "cool" ? (
        <g><rect x="64" y="82" width="72" height="14" rx="7" fill="#111111" /><rect x="96" y="86" width="8" height="6" fill="#F3F0E9" /></g>
      ) : (
        <g fill="#111111"><circle cx="80" cy="90" r="6" /><circle cx="120" cy="90" r="6" /></g>
      )}
      <path d={mouth} stroke="#703C43" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="66" cy="112" r="7" fill="#B7A895" opacity="0.7" />
      <circle cx="134" cy="112" r="7" fill="#B7A895" opacity="0.7" />
    </svg>
  );
}

/** Print artwork only — used to texture the 3D tote faces without its flat bag frame. */
export function TotePrint({ print, accent, className = "" }: { print: PrintKind; accent: string; className?: string }) {
  return (
    <svg viewBox="26 44 148 144" className={className} aria-hidden="true" focusable="false">
      <Print kind={print} accent={accent} />
    </svg>
  );
}
