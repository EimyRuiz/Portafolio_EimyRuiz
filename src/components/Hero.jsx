"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import SplitText from "./SplitText";
import RoleSlot from "./RoleSlot";
import ArchPhoto from "./ArchPhoto";
import Reveal from "./Reveal";
import Spheres from "./Spheres";
import Sprig from "./Sprig";
import { useApp } from "./AppProvider";
import { PORTFOLIO } from "@/data/portfolio";
import { depth, magnet, parallax } from "@/lib/pointer";
import { asset } from "@/lib/utils";

export default function Hero() {
  const C = PORTFOLIO.contact;
  const { ready, introDone } = useApp();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const mega = `mega${ready ? " in" : ""}${introDone ? " free" : ""}`;

  return (
    <section ref={ref} className="hero" id="inicio" {...parallax}>
      <div className="hero__panel" aria-hidden="true" />
      <motion.i className="disc disc--sand" style={{ y: drift }} aria-hidden="true" />
      <motion.i className="disc disc--rose" style={{ y: drift }} aria-hidden="true" />

      <div className="hero__stage">
        <div className="hero__rail" aria-hidden="true">
          <span className="hero__year">2026</span>
          <span className="hero__down">Desliza <b>↓</b></span>
        </div>

        <SplitText as="h1" className={`${mega} hero__title`} text="Portafolio" />

        <div className="hero__copy">
          <Reveal as="p" className="hero__kicker">Desarrollo de software y backend</Reveal>
          <Reveal as="p" className="hero__lead">
            Diseño y desarrollo soluciones web a la medida: interfaces cuidadas, arquitectura sólida y una experiencia pensada en cada detalle.
          </Reveal>
          <Reveal as="p" className="signature hero__sign"><span className="wipe">Eimy Juliana Ruiz Torres</span></Reveal>
          <Reveal as="p" className="hero__meta">Desarrolladora de software</Reveal>
          <Reveal as="p" className="hero__tags"><span>Portafolio creativo</span><i aria-hidden="true" /><RoleSlot /></Reveal>
          <Reveal className="hero__cta">
            <a className="btn btn--wine" href="#proyectos" {...magnet}>Ver proyectos <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn btn--line" href="#contacto" {...magnet}>Hablemos</a>
            {C.cv && <a className="btn btn--line" href={asset(C.cv)} download {...magnet}>Descargar CV</a>}
          </Reveal>
        </div>

        <Reveal className="hero__visual" variant="fade">
          <i className="disc disc--halo" aria-hidden="true" {...depth(-10)} />
          <Sprig className="sprig--l" />
          <Sprig className="sprig--l2" />
          <Sprig className="sprig--r" />
          <Sprig className="sprig--r2" />
          <div className="arch-ring" aria-hidden="true" />
          <svg className="orbit" viewBox="0 0 800 400" fill="none" aria-hidden="true"><ellipse cx="400" cy="200" rx="372" ry="130" transform="rotate(-17 400 200)" /></svg>
          {/* El título se repite dentro del arco en crema: cambia de color justo donde lo cruza */}
          <ArchPhoto srcs={["assets/foto.png", "assets/foto.jpg"]} alt="Retrato de Eimy Juliana Ruiz Torres" hint="assets/foto.png">
            <span className={`${mega} hero__title-in`} aria-hidden="true">
              {[..."Portafolio"].map((c, i) => <span className="ln" key={i}><span className="ch" style={{ "--i": i }}>{c}</span></span>)}
            </span>
          </ArchPhoto>
          <Spheres />
        </Reveal>

        <span className="hero__side" aria-hidden="true">Explora el espacio</span>
      </div>
    </section>
  );
}
