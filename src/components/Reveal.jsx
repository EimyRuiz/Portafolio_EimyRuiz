"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";

// Elemento que aparece al entrar en pantalla (después de la pantalla de carga).
// `as` elige la etiqueta y `variant="rise"` hace que suba desde más abajo.
export default function Reveal({ as: Tag = "div", variant = true, className = "", children, ...rest }) {
  const { ready } = useApp();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ready || seen) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setSeen(true); },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready, seen]);

  return (
    <Tag ref={ref} data-reveal={variant} className={`${className}${seen ? " in" : ""}`.trim() || undefined} {...rest}>
      {children}
    </Tag>
  );
}
