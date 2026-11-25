"use client";
import { useRef, useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import Reveal from "./Reveal";
import Sprig from "./Sprig";
import { useApp } from "./AppProvider";
import { magnet } from "@/lib/pointer";
import { PORTFOLIO } from "@/data/portfolio";

const C = PORTFOLIO.contact;

const RULES = {
  nombre: (v) => (v.trim().length >= 2 ? "" : "Escribe tu nombre."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Escribe un correo válido."),
  mensaje: (v) => (v.trim().length >= 10 ? "" : "Cuéntame un poco más (mínimo 10 caracteres)."),
};

function Field({ name, label, error, onCheck, children }) {
  return (
    <label>
      <span>{label}</span>
      {children({
        name, "aria-invalid": !!error, className: error ? "invalid" : undefined,
        onBlur: (e) => onCheck(name, e.target.value),
        onChange: (e) => error && onCheck(name, e.target.value),
      })}
      <small className="err" aria-live="polite">{error}</small>
    </label>
  );
}

export default function Contact() {
  const { toast } = useApp();
  const form = useRef(null);
  const [errors, setErrors] = useState({});

  const check = (name, value) => {
    const msg = RULES[name](value);
    setErrors((e) => ({ ...e, [name]: msg }));
    return msg;
  };

  const copyMail = async () => {
    try { await navigator.clipboard.writeText(C.email); toast("Correo copiado ✓"); }
    catch { toast("No se pudo copiar, selecciónalo manualmente"); }
  };

  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form.current));
    const bad = Object.keys(RULES).filter((k) => check(k, data[k] || ""));
    if (bad.length) { form.current.elements[bad[0]].focus(); return; }
    const subject = encodeURIComponent(`Contacto desde tu portafolio — ${data.nombre.trim()}`);
    const body = encodeURIComponent(`${data.mensaje.trim()}\n\n— ${data.nombre.trim()}\n${data.email.trim()}`);
    toast("Abriendo tu aplicación de correo…");
    window.location.href = `mailto:${C.email}?subject=${subject}&body=${body}`;
    form.current.reset();
    setErrors({});
  };

  return (
    <section className="ct" id="contacto">
        <Reveal as="h2" className="st st--light ct__title">Hagamos algo<br />extraordinario</Reveal>

        <div className="ct__grid">
          <form className="ct__form" ref={form} onSubmit={submit} noValidate>
            <Field name="nombre" label="Nombre" error={errors.nombre} onCheck={check}>
              {(p) => <input type="text" autoComplete="name" placeholder="Tu nombre" required {...p} />}
            </Field>
            <Field name="email" label="Correo" error={errors.email} onCheck={check}>
              {(p) => <input type="email" autoComplete="email" placeholder="tu@correo.com" required {...p} />}
            </Field>
            <Field name="mensaje" label="Mensaje" error={errors.mensaje} onCheck={check}>
              {(p) => <textarea rows={2} placeholder="Cuéntame sobre tu proyecto…" required {...p} />}
            </Field>
            <button className="btn btn--ghost" type="submit" {...magnet}>
              Enviar
              <Send size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>

          <div className="ct__info">
            {C.email && (
              <button className="ct__row" type="button" onClick={copyMail} title="Copiar correo">
                <Mail size={18} strokeWidth={1.4} aria-hidden="true" />
                <span>{C.email}</span><small>copiar</small>
              </button>
            )}
            <p className="ct__row ct__row--plain">
              <MapPin size={18} strokeWidth={1.4} aria-hidden="true" />
              <span>Medellín, Colombia</span>
            </p>
            <div className="ct__social">
              {C.github && (
                <a href={C.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.800 23.400c.6.100.8-.3.8-.6v-2c-3.300.7-4-1.600-4-1.600-.6-1.400-1.400-1.800-1.400-1.800-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.800 1.300 3.500 1 .1-.8.4-1.300.7-1.600-2.700-.3-5.500-1.300-5.500-5.900 0-1.300.5-2.400 1.200-3.200-.1-.3-.5-1.500.1-3.200 0 0 1-.3 3.300 1.200a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.7 1.700.2 2.900.1 3.200.8.800 1.200 1.900 1.200 3.200 0 4.600-2.800 5.600-5.500 5.900.4.400.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
                </a>
              )}
              {C.linkedin && (
                <a href={C.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><b>in</b></a>
              )}
              {C.whatsapp && (
                <a href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.700-5A8.500 8.500 0 1 1 8 19.300z" /><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-.8.800c-1-.4-1.800-1.200-2.200-2.200l.8-.8-1-2z" /></svg>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="ct__tile" aria-hidden="true">
          <Sprig className="ct__sprig" />
          <i className="sph sph--wine ct__s1" /><i className="sph ct__s2" /><i className="sph ct__s3" /><i className="sph sph--wine ct__s4" />
        </div>
    </section>
  );
}
