import { hasFinePointer, prefersReducedMotion } from "./utils";

/* Efectos del cursor listos para usar como props: <button {...magnet}>
   Solo actúan con mouse y si la persona no pidió reducir el movimiento. */
const enabled = () => hasFinePointer() && !prefersReducedMotion();

// Posición del cursor respecto al centro del elemento (de -0.5 a 0.5) y su tamaño
const fromCenter = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, w: r.width, h: r.height };
};

// Imán: el elemento se acerca al cursor
export const magnet = {
  "data-magnet": true,
  onPointerMove: (e) => {
    if (!enabled()) return;
    const { x, y, w, h } = fromCenter(e);
    e.currentTarget.style.transform = `translate(${x * w * 0.28}px, ${y * h * 0.35}px)`;
  },
  onPointerLeave: (e) => { e.currentTarget.style.transform = ""; },
};

// Inclinación 3D de las tarjetas
export const tilt = {
  onPointerMove: (e) => {
    if (!enabled()) return;
    const { x, y } = fromCenter(e);
    e.currentTarget.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
  },
  onPointerLeave: (e) => {
    e.currentTarget.style.removeProperty("--ry");
    e.currentTarget.style.removeProperty("--rx");
  },
};

// Paralaje: el contenedor guarda la posición del cursor y cada hijo con depth() se mueve según su profundidad
export const parallax = {
  onPointerMove: (e) => {
    if (!enabled()) return;
    e.currentTarget.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(4));
    e.currentTarget.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(4));
  },
  onPointerLeave: (e) => {
    e.currentTarget.style.removeProperty("--mx");
    e.currentTarget.style.removeProperty("--my");
  },
};
export const depth = (n) => ({ "data-depth": n, style: { "--d": n } });
