"use client";
import { useEffect, useRef, useState } from "react";
import { clamp, prefersReducedMotion } from "@/lib/utils";

export default function CountUp({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) { setN(to); return; }
    let raf;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now(), dur = 1500;
      (function step(now) {
        const p = clamp((now - start) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      })(start);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <p className="stat__n" ref={ref}>{n}</p>;
}
