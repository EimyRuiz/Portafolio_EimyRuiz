"use client";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import useScrollFrame from "@/hooks/useScrollFrame";
import { TIMELINE } from "@/data/portfolio";
import { clamp, prefersReducedMotion } from "@/lib/utils";

// La línea se dibuja con el scroll y cada hito se enciende al llegar a él
export default function Timeline() {
  const ref = useRef(null);
  const items = useRef([]);
  const [reached, setReached] = useState(0); // cuántos hitos están encendidos

  useScrollFrame(() => {
    const vh = window.innerHeight;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--p", clamp((vh * 0.7 - r.top) / r.height).toFixed(3));
    setReached(prefersReducedMotion()
      ? TIMELINE.length
      : items.current.filter((li) => li && li.getBoundingClientRect().top < vh * 0.75).length);
  });

  return (
    <section className="tl" id="trayectoria">
        <Reveal as="h2" className="st">Trayectoria</Reveal>
        <ol className="timeline" ref={ref}>
          {TIMELINE.map((t, i) => (
            <li key={t.title} ref={(el) => { items.current[i] = el; }} className={i < reached ? "on" : undefined}>
              <span className="timeline__dot" />
              <p className="timeline__date">{t.date}</p>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ol>
    </section>
  );
}
