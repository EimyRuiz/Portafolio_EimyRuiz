"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Reveal from "./Reveal";
import useBodyClass from "@/hooks/useBodyClass";
import { PORTFOLIO, FILTER_LABELS, KIND_LABELS } from "@/data/portfolio";
import { asset, pad } from "@/lib/utils";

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
              {p.demo && <a className="btn btn--wine" href={p.demo} target="_blank" rel="noopener noreferrer">Ver sitio ↗</a>}
              {p.code && <a className="btn btn--line" href={p.code} target="_blank" rel="noopener noreferrer">Ver código</a>}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

function Cover({ project: p, index }) {
  const [broken, setBroken] = useState(false);
  if (p.image && !broken) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="pc__img" src={asset(p.image)} alt="" onError={() => setBroken(true)} />;
  }
  // Portada dibujada con formas (sin letras) hasta que agregues una captura real
  return (
    <div className={`pc__art pc__art--${index % 4}`} aria-hidden="true">
      <i className="pc__sphere" /><i className="pc__arc" /><i className="pc__ring" />
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("todos");
  const [open, setOpen] = useState(null);
  useBodyClass("locked", !!open);
  const list = PORTFOLIO.projects.filter((p) => filter === "todos" || p.cats.includes(filter));

  return (
    <section className="pj" id="proyectos">
      <Reveal as="h2" className="st st--light">Proyectos destacados</Reveal>
      <Reveal as="span" className="divider" aria-hidden="true"><i />✦<i /></Reveal>

      <div className="filters" role="group" aria-label="Filtrar proyectos">
        {Object.entries(FILTER_LABELS).map(([k, v]) => (
          <button key={k} className="filter" type="button" aria-pressed={k === filter} onClick={() => setFilter(k)}>{v}</button>
        ))}
      </div>

      <div className="pj__grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.button key={p.title} layout className="pc" type="button" aria-label={`Ver detalles de ${p.title}`} onClick={() => setOpen(p)}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -6 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <span className="pc__frame">
                <Cover project={p} index={PORTFOLIO.projects.indexOf(p)} />
                {p.status && <span className="pill pill--live pc__status">{p.status}</span>}
              </span>
              <span className="pc__title">{pad(i + 1)} / {p.title}</span>
              <span className="pc__kind">{p.cats.map((c) => KIND_LABELS[c]).join(" · ")}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {!list.length && <p>Pronto habrá más proyectos aquí.</p>}
      <Modal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
