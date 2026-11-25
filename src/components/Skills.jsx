"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import { PORTFOLIO } from "@/data/portfolio";

export default function Skills() {
  const cats = PORTFOLIO.skills;
  const [active, setActive] = useState(cats[0].id);
  const tabs = useRef([]);
  const cat = cats.find((c) => c.id === active);

  const onKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const idx = cats.findIndex((c) => c.id === active);
    const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + cats.length) % cats.length;
    setActive(cats[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section className="sk" id="habilidades">
      <Reveal as="h2" className="st">Habilidades</Reveal>
      <div className="tabs" role="tablist" aria-label="Categorías de habilidades" onKeyDown={onKey}>
        {cats.map((c, i) => (
          <button key={c.id} id={`tab-${c.id}`} ref={(el) => { tabs.current[i] = el; }} className="tab" role="tab" type="button" aria-controls="skills-panel"
            aria-selected={c.id === active} tabIndex={c.id === active ? 0 : -1} onClick={() => setActive(c.id)}>
            {c.id === active && <motion.i className="tab__bg" layoutId="tab-bg" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
            <span>{c.label}</span>
          </button>
        ))}
      </div>
      <div className="sk__panel" id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={active} className="sk__list" initial="off" animate="on" exit="off" variants={{ on: { transition: { staggerChildren: 0.05 } } }}>
            {cat.items.map(([name, note]) => (
              <motion.li key={name} variants={{ off: { opacity: 0, y: 12 }, on: { opacity: 1, y: 0 } }} transition={{ duration: 0.3 }}>
                <b>{name}</b><span>{note}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
