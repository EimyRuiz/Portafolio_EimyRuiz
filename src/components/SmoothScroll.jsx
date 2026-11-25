"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/utils";

// Scroll suave (Lenis). Se detiene mientras el <body> esté bloqueado: carga, menú o ventana de proyecto.
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    const sync = () => (document.body.classList.contains("locked") ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    sync();
    return () => { mo.disconnect(); lenis.destroy(); };
  }, []);
  return null;
}
