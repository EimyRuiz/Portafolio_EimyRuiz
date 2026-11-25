"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";
import useBodyClass from "@/hooks/useBodyClass";
import { clamp, prefersReducedMotion } from "@/lib/utils";

export default function Loader() {
  const { ready, introDone, enter } = useApp();
  const [progress, setProgress] = useState(0); // de 0 a 1
  const [showEnter, setShowEnter] = useState(false);
  const enterBtn = useRef(null);
  useBodyClass("locked", !ready);

  useEffect(() => {
    if (prefersReducedMotion()) { enter(); return; }
    const t0 = performance.now();
    let raf, t1;
    const show = () => setShowEnter(true);
    const step = (now) => {
      const p = clamp((now - t0) / 1500);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(step); else t1 = setTimeout(show, 200);
    };
    raf = requestAnimationFrame(step);
    const t2 = setTimeout(show, 6000); // seguro por si algo falla
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); };
  }, [enter]);

  useEffect(() => { if (showEnter) enterBtn.current?.focus(); }, [showEnter]);

  if (introDone) return null;
  return (
    <div className={`loader${ready ? " done" : ""}`}>
      <p className="loader__name">Eimy <em>Ruiz</em></p>
      <p className="loader__n"><span>{Math.round((1 - Math.pow(1 - progress, 3)) * 100)}</span>%</p>
      <span className="loader__bar"><i style={{ transform: `scaleX(${progress})` }} /></span>
      <div className="loader__enter" hidden={!showEnter}>
        <button ref={enterBtn} className="btn btn--cream" type="button" onClick={enter}>Entrar</button>
      </div>
    </div>
  );
}
