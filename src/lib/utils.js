export const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const pad = (n) => String(n).padStart(2, "0");
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mulberry = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
// Rutas de /public (respeta el basePath cuando se publica en una subcarpeta)
export const asset = (p) => (/^(https?:|mailto:|#)/.test(p) ? p : `${BASE_PATH}/${p.replace(/^\//, "")}`);
export const prefersReducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasFinePointer = () => typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
