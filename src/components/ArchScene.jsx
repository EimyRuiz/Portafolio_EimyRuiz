"use client";
import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Escena 3D dentro del arco de la portada. Si no hay WebGL, queda el degradado vino del arco.
const ArchScene3D = dynamic(() => import("./ArchScene3D"), { ssr: false });

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const hasWebGL = () => {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
};

export default function ArchScene({ children }) {
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setUse3D(hasWebGL()); }, []);
  return (
    <figure className={`arch arch--3d${ready ? " is-ready" : ""}`} aria-hidden="true">
      {use3D && <Guard onFail={() => setReady(false)}><ArchScene3D onReady={() => setReady(true)} /></Guard>}
      {children}
    </figure>
  );
}
