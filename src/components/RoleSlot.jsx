"use client";
import { useEffect, useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/utils";

// Frases que rotan en el hero
export default function RoleSlot() {
  const list = PORTFOLIO.roles;
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("");

  useEffect(() => {
    if (prefersReducedMotion() || list.length < 2) return;
    let t2, r1, r2;
    const id = setInterval(() => {
      setPhase("out");
      t2 = setTimeout(() => {
        setI((n) => (n + 1) % list.length);
        setPhase("pre");
        r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setPhase("")); });
      }, 600);
    }, 2800);
    return () => { clearInterval(id); clearTimeout(t2); cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [list.length]);

  return (
    <span className="slot" aria-live="polite">
      <span className={`slot__in${phase ? " " + phase : ""}`}>{list[i]}</span>
    </span>
  );
}
