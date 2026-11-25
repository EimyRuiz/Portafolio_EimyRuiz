"use client";
import { useRef } from "react";
import { useInView } from "motion/react";

// Rama dorada de líneas finas que se dibuja al entrar en pantalla
const LEAVES = [];
for (let i = 0; i < 7; i++) {
  const y = 280 - i * 38;
  const x = 60 + Math.sin(i * 0.7) * 7;
  const s = 1.12 - i * 0.085;
  [-1, 1].forEach((side) => LEAVES.push({ i, t: `translate(${x.toFixed(1)} ${(y - (side > 0 ? 16 : 0)).toFixed(1)}) rotate(${side * (52 - i * 2)}) scale(${s.toFixed(2)})` }));
}
LEAVES.push({ i: 7, t: "translate(56 20) rotate(-4) scale(0.62)" });
const LEAF = ["M0 0 C15 -14 16 -44 0 -68 C-14 -46 -14 -16 0 0 Z", "M0 0 L0 -66", "M0 0 C8 -18 9 -44 0 -68", "M0 0 C-7 -18 -8 -44 0 -68", "M0 -2 C12 -18 13 -42 2 -62", "M0 -2 C-11 -18 -12 -42 -2 -62"];

export default function Sprig({ className = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  return (
    <svg ref={ref} className={`sprig ${className}${seen ? " in" : ""}`} viewBox="-20 -30 160 340" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path pathLength="1" strokeWidth="1.3" d="M60 308 C 52 230 70 130 56 20" />
      {LEAVES.map(({ i, t }, k) => (
        <g key={k} transform={t} style={{ "--i": i }}>
          {LEAF.map((d, j) => <path key={j} d={d} pathLength="1" strokeWidth={j ? 0.5 : 1.1} />)}
        </g>
      ))}
    </svg>
  );
}
