"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export default function AppProvider({ children }) {
  const [ready, setReady] = useState(false);         // se entró al sitio (la pantalla de carga empieza a salir)
  const [introDone, setIntroDone] = useState(false); // terminó la animación de entrada
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const timer = useRef();

  const enter = useCallback(() => setReady(true), []);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setIntroDone(true), 2600);
    return () => clearTimeout(t);
  }, [ready]);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastShow(false), 2600);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ ready, introDone, enter, toast }), [ready, introDone, enter, toast]);

  return (
    <AppContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <div className={`toast${toastShow ? " show" : ""}`} role="status" aria-live="polite">{toastMsg}</div>
    </AppContext.Provider>
  );
}
