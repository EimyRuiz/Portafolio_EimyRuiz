"use client";
import { useEffect, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { CapsuleGeometry, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// El arco grande de la portada como un volumen redondo (media esfera arriba + cilindro abajo),
// con el mismo material y las mismas luces que las esferas vino (ver Spheres3D): toda la figura
// se sombrea como una de ellas, con su brillo arriba y los bordes oscureciéndose.
// Cámara ortográfica: 1 unidad = 1px, así la silueta coincide exactamente con el recorte CSS del arco.
const WINE = { color: "#560a1f", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.25 };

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

function Arch() {
  const { size } = useThree();
  const r = size.width / 2;
  // El cilindro mide lo mismo que el arco: la tapa de abajo queda fuera del lienzo.
  const geo = useMemo(() => new CapsuleGeometry(r, size.height, 64, 128), [r, size.height]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} position={[0, -r, 0]}>
      <meshPhysicalMaterial {...WINE} />
    </mesh>
  );
}

// La escena es estática: solo se vuelve a dibujar al cambiar de tamaño.
export default function ArchScene3D({ onReady }) {
  return (
    <div className="arch__scene" aria-hidden="true">
      <Canvas orthographic dpr={[1, 2]} camera={{ position: [0, 0, 1000], zoom: 1, near: 1, far: 3000 }}
        gl={{ alpha: true, antialias: true }} frameloop="demand"
        onCreated={() => onReady?.()}>
        <Lights />
        <Arch />
      </Canvas>
    </div>
  );
}
