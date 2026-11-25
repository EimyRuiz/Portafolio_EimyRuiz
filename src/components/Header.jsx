"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import useBodyClass from "@/hooks/useBodyClass";
import { magnet } from "@/lib/pointer";

const LINKS = [
  ["#inicio", "Inicio"], ["#sobre-mi", "Sobre mí"], ["#habilidades", "Habilidades"],
  ["#trayectoria", "Trayectoria"], ["#proyectos", "Proyectos"], ["#proceso", "Proceso"], ["#contacto", "Contacto"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const menuBtn = useRef(null);
  const { scrollY } = useScroll();
  useBodyClass("locked", open);

  // Se esconde al bajar y vuelve al subir
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - prev) > 2) setHidden(y > prev && y > 160);
    setSolid(y > 60);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header className={`top${solid && !open ? " top--solid" : ""}${open ? " top--open" : ""}`} id="top"
        animate={{ y: hidden && !open ? "-110%" : "0%" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}>
        <a href="#inicio" className="top__logo" aria-label="Eimy Ruiz, ir al inicio" {...magnet}>
          <span>E</span><b>Eimy Ruiz</b>
        </a>
        <div className="top__right">
          <nav className="top__nav" aria-label="Accesos rápidos">
            <a href="#proyectos">Proyectos</a>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <button ref={menuBtn} className="top__menu" type="button" aria-expanded={open} aria-controls="overlay" onClick={() => setOpen(!open)} {...magnet}>
            {open ? "Cerrar" : "Menú"}
            {open ? <X size={20} strokeWidth={1.4} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.4} aria-hidden="true" />}
          </button>
        </div>
      </motion.header>

      <div className={`overlay${open ? " open" : ""}`} id="overlay" inert={!open}>
        <nav className="overlay__nav" aria-label="Principal">
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <small>{String(i + 1).padStart(2, "0")}</small><span style={{ "--i": i }}>{label}</span>
            </a>
          ))}
        </nav>
        <p className="overlay__foot">Medellín, Colombia ✦ Código, criterio y cuidado</p>
      </div>
    </>
  );
}
