"use client";
import { useEffect, useRef } from "react";

// Ejecuta `callback` al montar y, como máximo una vez por cuadro, al hacer scroll o cambiar el tamaño.
export default function useScrollFrame(callback) {
  const saved = useRef(callback);
  useEffect(() => { saved.current = callback; });

  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; saved.current(); };
    const request = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);
}
