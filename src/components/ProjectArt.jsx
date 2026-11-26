// Ilustraciones animadas de cada proyecto (solo SVG + CSS, sin imágenes)

const CREAM = "#f6e4da";
const LIGHT = "#fff4ee";
const WINE = "#8a1f35";
const DARK = "#2a0610";
const GOLD = "#c9a56b";
const ROSE = "#d9a3a0";

function Defs() {
  return (
    <defs>
      <linearGradient id="paArch" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5c1a2a" />
        <stop offset="1" stopColor="#2a0610" />
      </linearGradient>
      <linearGradient id="paScreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6a1a2e" />
        <stop offset="1" stopColor="#2a0610" />
      </linearGradient>
    </defs>
  );
}

function Dog() {
  return (
    <>
      <path d="M95 200 V82 A55 55 0 0 1 205 82 V200" fill="url(#paArch)" stroke={GOLD} strokeWidth="1.2" />
      <path d="M86 200 V82 A64 64 0 0 1 214 82 V200" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />
      <ellipse cx="150" cy="196" rx="52" ry="9" fill={ROSE} />
      <g className="pa__tail"><path d="M178 182 Q206 178 202 148" fill="none" stroke={CREAM} strokeWidth="9" strokeLinecap="round" /></g>
      <ellipse cx="150" cy="172" rx="34" ry="30" fill={CREAM} />
      <rect x="133" y="160" width="14" height="38" rx="6" fill={LIGHT} />
      <rect x="153" y="160" width="14" height="38" rx="6" fill={LIGHT} />
      <g className="pa__head">
        <g className="pa__ear pa__ear--l"><ellipse cx="117" cy="102" rx="11" ry="24" transform="rotate(22 117 102)" fill={WINE} /></g>
        <g className="pa__ear pa__ear--r"><ellipse cx="183" cy="102" rx="11" ry="24" transform="rotate(-22 183 102)" fill={WINE} /></g>
        <ellipse cx="150" cy="106" rx="33" ry="30" fill={LIGHT} />
        <g className="pa__blink"><circle cx="138" cy="102" r="4" fill={DARK} /><circle cx="162" cy="102" r="4" fill={DARK} /></g>
        <ellipse cx="150" cy="118" rx="13" ry="9" fill="#fff9f5" />
        <ellipse cx="150" cy="113" rx="5.5" ry="3.8" fill={DARK} />
        <path d="M144 120 Q150 125 156 120" fill="none" stroke={DARK} strokeWidth="1.6" strokeLinecap="round" />
        <g className="pa__tongue"><path d="M146 122 h8 v6 a4 4 0 0 1 -8 0 z" fill="#e57b8b" /></g>
      </g>
      <rect x="126" y="134" width="48" height="7" rx="3.5" fill={GOLD} />
      <circle cx="150" cy="146" r="6" fill={WINE} />
    </>
  );
}

function Car() {
  return (
    <>
      <g className="pa__gear-big" fill="none" stroke={GOLD} opacity="0.55">
        <circle cx="130" cy="88" r="48" strokeWidth="9" strokeDasharray="8 7" />
        <circle cx="130" cy="88" r="36" strokeWidth="1.2" />
        <circle cx="130" cy="88" r="16" strokeWidth="1.2" />
      </g>
      <g className="pa__gear-small">
        <circle cx="200" cy="48" r="22" fill="none" stroke={ROSE} strokeWidth="10" strokeDasharray="7 5.5" />
        <circle cx="200" cy="48" r="17" fill={ROSE} />
        <circle cx="200" cy="48" r="6" fill={DARK} />
      </g>
      <g className="pa__wrench" fill={CREAM}>
        <rect x="56" y="70" width="8" height="58" rx="4" />
        <circle cx="60" cy="70" r="12" />
        <rect x="56" y="54" width="8" height="14" fill="#3a0d18" />
      </g>
      <rect x="141" y="150" width="18" height="50" fill={ROSE} />
      <rect x="112" y="194" width="76" height="6" rx="2" fill={ROSE} />
      <g className="pa__lift">
        <rect x="82" y="143" width="136" height="7" rx="3" fill={GOLD} />
        <path d="M92 135 Q92 118 108 116 L128 100 Q133 96 142 96 L180 96 Q188 96 194 103 L206 116 Q218 118 218 128 L218 135 Z" fill={CREAM} />
        <path d="M134 103 L148 103 L148 115 L122 115 Z" fill={WINE} opacity="0.55" />
        <path d="M153 103 L181 103 Q186 103 189 107 L196 115 L153 115 Z" fill={WINE} opacity="0.55" />
        <rect x="200" y="122" width="10" height="4" rx="2" fill={GOLD} />
        {[120, 190].map((x) => (
          <g key={x} className="pa__wheel" style={{ transformOrigin: `${x}px 136px` }}>
            <circle cx={x} cy="136" r="11" fill={DARK} stroke={CREAM} strokeWidth="3.5" />
            <path d={`M${x - 5} 131 L${x + 5} 141 M${x + 5} 131 L${x - 5} 141`} stroke={CREAM} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </>
  );
}

function Phone() {
  return (
    <>
      <path d="M95 200 V82 A55 55 0 0 1 205 82 V200" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />
      <g className="pa__waves" fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
        <path d="M200 60 a14 14 0 0 1 0 20" /><path d="M207 53 a24 24 0 0 1 0 34" />
      </g>
      <g className="pa__phone">
        <rect x="116" y="38" width="68" height="124" rx="13" fill={CREAM} />
        <rect x="122" y="50" width="56" height="100" rx="6" fill="url(#paScreen)" />
        <rect x="142" y="43" width="16" height="3" rx="1.5" fill={ROSE} />
        <path className="pa__crack" d="M130 62 L146 82 L138 92 L158 112 L150 124 L170 142" fill="none" stroke={LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
        <path className="pa__bolt" d="M154 74 L140 102 H151 L146 126 L162 94 H151 Z" fill={GOLD} />
      </g>
      <g className="pa__driver">
        <rect x="216" y="120" width="12" height="34" rx="5" fill={WINE} />
        <rect x="220" y="96" width="4" height="26" fill={CREAM} />
        <path d="M220 96 L222 90 L224 96 Z" fill={CREAM} />
      </g>
      <g fill={GOLD}>
        <circle className="pa__spark" cx="92" cy="60" r="2.5" />
        <circle className="pa__spark pa__spark--2" cx="80" cy="96" r="2" />
        <circle className="pa__spark pa__spark--3" cx="208" cy="168" r="2.2" />
      </g>
      <ellipse cx="150" cy="190" rx="54" ry="7" fill={ROSE} opacity="0.8" />
    </>
  );
}

const ART = { dog: Dog, car: Car, phone: Phone };
// Encuadre de cada dibujo: incluye todo su recorrido animado para que nunca se corte
const VIEW = { dog: "78 14 144 186", car: "10 12 232 188", phone: "72 16 196 184" };

export default function ProjectArt({ kind }) {
  const Art = ART[kind] || Dog;
  return (
    <div className={`pa pa--${kind}`} aria-hidden="true">
      <svg viewBox={VIEW[kind] || VIEW.dog} preserveAspectRatio="xMidYMax meet">
        <Defs />
        <Art />
      </svg>
      <i className="pa__ball pa__ball--1" /><i className="pa__ball pa__ball--2" /><i className="pa__ball pa__ball--3" />
    </div>
  );
}
