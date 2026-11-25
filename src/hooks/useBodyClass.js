"use client";
import { useEffect } from "react";

// Agrega una clase al <body> mientras `active` sea verdadero y la quita al terminar.
export default function useBodyClass(name, active) {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add(name);
    return () => document.body.classList.remove(name);
  }, [name, active]);
}
