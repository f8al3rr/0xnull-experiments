import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function FloatingBox() {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ref.current) {
      return;
    }

    ref.current.rotation.x = state.clock.elapsedTime * 0.35;
    ref.current.rotation.y = state.clock.elapsedTime * 0.55;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={ref} castShadow receiveShadow>
        <boxGeometry args={[1.8, 1.8, 1.8]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.2} roughness={0.15} />
      </mesh>
    </Float>
  );
}

export default function App() {
  return (
    <main className="layout">
      <section className="copy">
        <p className="eyebrow">React Three Fiber</p>
        <h1>starter-r3f</h1>
        <p>
          Use this when the experiment benefits from React composition, UI state, or R3F-driven scene structure.
        </p>
      </section>
      <section className="stage">
        <Canvas camera={{ position: [0, 0.8, 5], fov: 52 }} shadows>
          <color attach="background" args={["#1f0b24"]} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[4, 5, 3]} intensity={2.5} castShadow />
          <FloatingBox />
          <Environment preset="sunset" />
          <OrbitControls enablePan={false} />
        </Canvas>
      </section>
    </main>
  );
}
