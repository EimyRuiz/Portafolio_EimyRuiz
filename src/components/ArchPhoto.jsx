"use client";
import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import { asset } from "@/lib/utils";

// Arco para tu foto. Prueba cada ruta de `srcs` en orden; si ninguna existe, muestra el espacio reservado.
export default function ArchPhoto({ srcs, alt, hint, children, ...rest }) {
  const [i, setI] = useState(0);
  const img = useRef(null);
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setI((n) => n + 1);
  }, [i]);
  return (
    <figure className="arch" {...rest}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {i < srcs.length && <img key={i} ref={img} src={asset(srcs[i])} alt={alt} onError={() => setI((n) => n + 1)} />}
      <figcaption className="arch__slot">
        <Camera size={26} strokeWidth={1.3} aria-hidden="true" />
        <span>Aquí va tu foto</span>
        <small>{hint}</small>
      </figcaption>
      {children}
    </figure>
  );
}
