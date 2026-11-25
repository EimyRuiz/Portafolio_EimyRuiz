"use client";
import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SPHERES } from "@/data/heroSpheres";

// Three.js se descarga aparte y solo en pantallas grandes con WebGL; mientras tanto (o en móvil) se ven esferas CSS.
const Spheres3D = dynamic(() => import("./Spheres3D"), { ssr: false });

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const canUse3D = () => {
  if (!matchMedia("(min-width: 961px)").matches) return false;
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
};

export default function Spheres() {
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setUse3D(canUse3D()); }, []);
  const fail = () => { setReady(false); setUse3D(false); };
  return (
    <>
      {!ready && SPHERES.map((s, i) => (
        <i key={i} aria-hidden="true" className={`sph${s.wine ? " sph--wine" : ""}`}
          style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%`, width: `calc(var(--u) * ${s.r * 2})`, animationDelay: `${-i * 0.9}s` }} />
      ))}
      {use3D && <Guard onFail={fail}><Spheres3D onReady={() => setReady(true)} /></Guard>}
    </>
  );
}
