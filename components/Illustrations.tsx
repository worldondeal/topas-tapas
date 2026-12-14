/* Claymorphism illustrations — no outlines, no hard strokes.
   Depth comes from gradients (light top → dark bottom) + a soft SVG drop shadow,
   the way puffy clay models read. */

type P = { className?: string };

const SHADOW = "clay-illu-shadow";

/** shared soft-shadow filter, injected once per SVG via <defs> */
function Defs() {
  return (
    <defs>
      <filter id={SHADOW} x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#b8866a" floodOpacity="0.4" />
      </filter>
      <linearGradient id="g-bread" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f6e2b6" />
        <stop offset="60%" stopColor="#e9c989" />
        <stop offset="100%" stopColor="#cfa25f" />
      </linearGradient>
      <linearGradient id="g-cheese" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd166" />
        <stop offset="55%" stopColor="#f2a93b" />
        <stop offset="100%" stopColor="#d98a12" />
      </linearGradient>
      <linearGradient id="g-pot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d4785a" />
        <stop offset="55%" stopColor="#b85637" />
        <stop offset="100%" stopColor="#8f3d22" />
      </linearGradient>
      <linearGradient id="g-beer" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffcf6b" />
        <stop offset="60%" stopColor="#f2a93b" />
        <stop offset="100%" stopColor="#d17f10" />
      </linearGradient>
      <linearGradient id="g-olive" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8a9a52" />
        <stop offset="100%" stopColor="#4f5b2e" />
      </linearGradient>
      <linearGradient id="g-plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f3e7d8" />
      </linearGradient>
      <linearGradient id="g-foam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f6ead9" />
      </linearGradient>
    </defs>
  );
}

/** Pincho — baguette slice, melted cheese, onion, chives on a pick. */
export function Pincho({ className }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Illustration d'un pincho">
      <Defs />
      <g filter={`url(#${SHADOW})`}>
        {/* pick (a wooden stick, not an outline) */}
        <rect x="107" y="40" width="10" height="140" rx="5" fill="#b98a5a" />
        <circle cx="112" cy="34" r="13" fill="#d24a2c" />

        {/* bread slice */}
        <ellipse
          cx="110"
          cy="158"
          rx="86"
          ry="38"
          transform="rotate(-7 110 158)"
          fill="url(#g-bread)"
        />
        {/* melted cheese cap */}
        <path
          d="M44 148 q14 -32 54 -32 q44 0 62 28 q-8 26 -58 32 q-52 4 -58 -28 Z"
          fill="url(#g-cheese)"
        />
        {/* cheese highlight */}
        <path
          d="M64 134 q16 -14 40 -14"
          stroke="#fff3cf"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        {/* onion rings (shape-native strokes) */}
        <circle cx="92" cy="140" r="13" fill="none" stroke="#c4453a" strokeWidth="8" />
        <circle cx="132" cy="149" r="9" fill="none" stroke="#c4453a" strokeWidth="8" />
        {/* chives */}
        <rect x="72" y="158" width="24" height="8" rx="4" transform="rotate(-20 72 158)" fill="#6b7a3f" />
        <rect x="142" y="126" width="24" height="8" rx="4" transform="rotate(-24 142 126)" fill="#6b7a3f" />
        <rect x="118" y="166" width="22" height="8" rx="4" transform="rotate(-14 118 166)" fill="#8a9a52" />
      </g>
    </svg>
  );
}

/** Cazuela — terracotta pot of stew with chorizo. */
export function Cazuela({ className }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Illustration d'une cazuela">
      <Defs />
      {/* steam */}
      <g stroke="#c9a58a" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M84 56 q11 -15 0 -30" />
        <path d="M110 50 q11 -17 0 -32" />
        <path d="M136 56 q11 -15 0 -30" />
      </g>

      <g filter={`url(#${SHADOW})`}>
        {/* handles */}
        <rect x="18" y="112" width="34" height="26" rx="13" fill="#a94e2f" />
        <rect x="168" y="112" width="34" height="26" rx="13" fill="#a94e2f" />
        {/* pot */}
        <path
          d="M40 104 L180 104 L168 178 q-4 24 -30 24 L82 202 q-26 0 -30 -24 Z"
          fill="url(#g-pot)"
        />
        {/* rim */}
        <ellipse cx="110" cy="104" rx="72" ry="22" fill="#e0906f" />
        {/* stew */}
        <ellipse cx="110" cy="106" rx="62" ry="17" fill="url(#g-cheese)" />
        {/* chorizo */}
        <circle cx="90" cy="103" r="12" fill="#d24a2c" />
        <circle cx="126" cy="110" r="10" fill="#a6351c" />
        <circle cx="137" cy="98" r="8" fill="#d24a2c" />
        {/* pot highlight */}
        <path d="M64 142 q6 34 24 52" stroke="#f3b79c" strokeWidth="9" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>
    </svg>
  );
}

/** Cerveza — cold beer. */
export function Cerveza({ className }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Illustration d'une bière">
      <Defs />
      <g filter={`url(#${SHADOW})`}>
        {/* foam */}
        <path
          d="M54 78 q4 -30 32 -28 q10 -20 36 -14 q24 -6 34 16 q22 6 16 28 Z"
          fill="url(#g-foam)"
        />
        {/* glass */}
        <path
          d="M54 84 L168 84 L155 196 q-2 16 -21 16 L79 212 q-19 0 -21 -16 Z"
          fill="url(#g-beer)"
        />
        {/* bubbles */}
        <circle cx="92" cy="144" r="7" fill="#fff6e2" opacity="0.9" />
        <circle cx="122" cy="168" r="5.5" fill="#fff6e2" opacity="0.9" />
        <circle cx="104" cy="192" r="4.5" fill="#fff6e2" opacity="0.9" />
        <circle cx="136" cy="132" r="4.5" fill="#fff6e2" opacity="0.9" />
        {/* glass shine */}
        <path d="M74 100 L66 192" stroke="#ffe7ae" strokeWidth="10" strokeLinecap="round" opacity="0.65" />
      </g>
    </svg>
  );
}

/** Plate of olives. */
export function Olives({ className }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Illustration d'une assiette d'olives">
      <Defs />
      <g filter={`url(#${SHADOW})`}>
        {/* plate */}
        <ellipse cx="110" cy="142" rx="88" ry="46" fill="url(#g-plate)" />
        <ellipse cx="110" cy="138" rx="64" ry="30" fill="#f7ecdd" />
        {/* olives */}
        <ellipse cx="86" cy="132" rx="21" ry="15" transform="rotate(-18 86 132)" fill="url(#g-olive)" />
        <ellipse cx="126" cy="144" rx="21" ry="15" transform="rotate(12 126 144)" fill="#6b7a3f" />
        <ellipse cx="108" cy="120" rx="19" ry="14" transform="rotate(-4 108 120)" fill="#a6351c" />
        {/* pimentos */}
        <rect x="76" y="126" width="18" height="6" rx="3" transform="rotate(-18 76 126)" fill="#f2a93b" />
        <rect x="116" y="138" width="18" height="6" rx="3" transform="rotate(12 116 138)" fill="#f2a93b" />
        {/* shine */}
        <ellipse cx="98" cy="114" rx="14" ry="6" fill="#ffffff" opacity="0.4" transform="rotate(-14 98 114)" />
      </g>
    </svg>
  );
}

/** Starburst sticker — soft, puffy, gradient-filled. */
export function Starburst({
  children,
  className = "",
  tone = "paprika",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "paprika" | "honey" | "olive";
}) {
  const bg =
    tone === "paprika"
      ? "linear-gradient(150deg, #e8674a, #d24a2c 55%, #a6351c)"
      : tone === "honey"
        ? "linear-gradient(150deg, #ffc96b, #f2a93b 55%, #d98a12)"
        : "linear-gradient(150deg, #8a9a52, #5d6b36)";
  const fg = tone === "honey" ? "text-[#33170f]" : "text-[#fff9f2]";

  return (
    <span
      className={`inline-flex items-center justify-center px-5 py-4 text-center leading-none ${fg} ${className}`}
      style={{
        background: bg,
        filter: "drop-shadow(0 10px 16px rgba(186, 132, 100, 0.4))",
        clipPath:
          "polygon(50% 0%, 61% 12%, 76% 6%, 82% 21%, 97% 24%, 94% 40%, 100% 52%, 89% 63%, 92% 79%, 76% 82%, 68% 97%, 52% 92%, 38% 100%, 27% 89%, 11% 90%, 8% 74%, 0% 62%, 8% 48%, 3% 32%, 19% 26%, 24% 10%, 40% 13%",
      }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
