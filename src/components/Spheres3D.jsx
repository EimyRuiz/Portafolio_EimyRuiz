"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SPHERES } from "@/data/heroSpheres";
import { prefersReducedMotion } from "@/lib/utils";

// El lienzo sobresale del arco: 40% a cada lado y 12% arriba (ver .hero__spheres)
const SIDE = 0.4, TOP = 0.12;

function Lights() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.4;
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-300, 400, 500]} intensity={2.1} />
    </>
  );
}

function Ball({ s, i, pointer }) {
  const mesh = useRef(null);
  const size = useThree((st) => st.size);
  const W = size.width / (1 + SIDE * 2), H = size.height / (1 + TOP), u = W / 440;
  const base = useMemo(() => [-size.width / 2 + (SIDE + s.x) * W, size.height / 2 - (TOP + s.y) * H], [size, s, W, H]);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime, k = s.r * 0.9;
    const m = mesh.current.position;
    const tx = base[0] + pointer.current.x * k + Math.cos(t * 0.5 + i) * 3 * u;
    const ty = base[1] - pointer.current.y * k + Math.sin(t * 0.8 + i * 1.7) * 8 * u;
    if (!mesh.current.userData.placed) { m.set(tx, ty, 0); mesh.current.userData.placed = true; }
    m.x += (tx - m.x) * 0.08; m.y += (ty - m.y) * 0.08;
  });
  return (
    <mesh ref={mesh} position={[base[0], base[1], 0]} scale={s.r * u}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshPhysicalMaterial color={s.wine ? "#560a1f" : "#c9726f"} roughness={s.wine ? 0.28 : 0.42} clearcoat={s.wine ? 1 : 0.5} clearcoatRoughness={0.25} />
    </mesh>
  );
}

export default function Spheres3D({ onReady }) {
  const box = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    const onMove = (e) => { pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }; };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <div ref={box} className="hero__spheres" aria-hidden="true">
      <Canvas orthographic dpr={[1, 2]} camera={{ position: [0, 0, 500], zoom: 1, near: 1, far: 1000 }}
        gl={{ alpha: true, antialias: true }} frameloop={prefersReducedMotion() ? "demand" : visible ? "always" : "never"} onCreated={onReady}>
        <Lights />
        {SPHERES.map((s, i) => <Ball key={i} s={s} i={i} pointer={pointer} />)}
      </Canvas>
    </div>
  );
}
