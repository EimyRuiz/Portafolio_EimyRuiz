"use client";
import { useRef, useState } from "react";
import useScrollFrame from "@/hooks/useScrollFrame";
import { clamp, prefersReducedMotion } from "@/lib/utils";

// Frase que se ilumina palabra por palabra con el scroll
export default function Statement({ text }) {
  const words = text.split(/\s+/);
  const ref = useRef(null);
  const [lit, setLit] = useState(0);

  useScrollFrame(() => {
    const r = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = prefersReducedMotion() ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25));
    setLit(Math.round(p * words.length));
  });

  return (
    <p className="statement" ref={ref}>
      {words.map((w, i) => (
        <span key={i}><span className={`w${i < lit ? " on" : ""}`}>{w}</span>{i < words.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}
