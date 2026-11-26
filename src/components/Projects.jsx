"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";
import useBodyClass from "@/hooks/useBodyClass";
import { PORTFOLIO } from "@/data/portfolio";
import { pad } from "@/lib/utils";

function Modal({ project: p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);

  return (
    <dialog className="modal" data-lenis-prevent ref={ref} aria-labelledby="modalTitle" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <button className="modal__close" type="button" aria-label="Cerrar" onClick={onClose}>
        <X size={18} aria-hidden="true" />
      </button>
      <div className="modal__body">
        {p && (
          <div className="modal__content">
            {p.status && <span className="pill pill--live">{p.status}</span>}
            <h3 id="modalTitle">{p.title}</h3>
            <p>{p.description}</p>
            <h4>Lo más importante</h4>
            <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <h4>Tecnologías</h4>
            <div className="pills">{p.tags.map((t) => <span className="pill" key={t}>{t}</span>)}</div>
            <div className="modal__actions">
              {p.demo && <a className="btn btn--wine" href={p.demo} target="_blank" rel="noopener noreferrer">Ver página ↗</a>}
              {p.code && <a className="btn btn--line" href={p.code} target="_blank" rel="noopener noreferrer">Repositorio</a>}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  useBodyClass("locked", !!open);
  const list = PORTFOLIO.projects;

  return (
    <section className="pj" id="proyectos">
      <Reveal as="h2" className="st st--light">Proyectos destacados</Reveal>
      <Reveal as="span" className="divider" aria-hidden="true"><i />✦<i /></Reveal>

      <div className="pj__list">
        {list.map((p, i) => (
          <Reveal key={p.title} className={`pk${i % 2 ? " pk--flip" : ""}`}>
            <motion.button className="pk__card" type="button" aria-label={`Ver detalles de ${p.title}`} onClick={() => setOpen(p)}
              whileHover={{ y: -4 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <span className="pk__text">
                <span className="pk__num">{pad(i + 1)}<i /></span>
                <span className="pk__title">{p.title}</span>
                <span className="pk__sub">{p.subtitle}</span>
                <span className="pk__tags">
                  {p.cats.map((c) => <span key={c}>{c}</span>)}
                  {p.status && <span className="pk__live">{p.status}</span>}
                </span>
              </span>
              <ProjectArt kind={p.art} />
            </motion.button>
            {(p.demo || p.code) && (
              <span className="pk__links">
                {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={16} aria-hidden="true" />Ver página</a>}
                {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer"><GitHubIcon />Repositorio</a>}
              </span>
            )}
          </Reveal>
        ))}
      </div>
      <Modal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
  );
}
