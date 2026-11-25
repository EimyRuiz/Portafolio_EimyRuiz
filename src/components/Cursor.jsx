"use client";
import { useEffect, useRef, useState } from "react";
import useBodyClass from "@/hooks/useBodyClass";
import { hasFinePointer, prefersReducedMotion } from "@/lib/utils";

// Cursor personalizado: un punto que sigue al mouse y un anillo que llega con retraso
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [active, setActive] = useState(false);
  const [hover, setHover] = useState(false);
  useBodyClass("has-cursor", active);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    setActive(true);
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, raf = 0;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      setHover(e.target instanceof Element && !!e.target.closest("a, button, .skill"));
    };
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <>
      <div ref={ring} className={`cur-ring${hover ? " cur-ring--hover" : ""}`} aria-hidden="true" />
      <div ref={dot} className="cur-dot" aria-hidden="true" />
    </>
  );
}
