"use client";
import { useRef } from "react";
import useScrollFrame from "@/hooks/useScrollFrame";

// Barra superior que muestra cuánto se ha recorrido de la página
export default function ScrollProgress() {
  const ref = useRef(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    ref.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  });
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
