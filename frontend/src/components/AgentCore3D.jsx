import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  TorusKnot,
  MeshDistortMaterial,
  Float,
  MeshWobbleMaterial,
} from "@react-three/drei";

function NeuralWaveform({ pressure, context }) {
  const knotRef = useRef();
  const wireRef = useRef();

  const speed = 0.5 + pressure / 50;
  const color =
    context === "gaming"
      ? "#b48ead"
      : context === "working"
      ? "#a3be8c"
      : "#81a1c1";

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    knotRef.current.rotation.set(t * 0.2, t * 0.3, 0);
    wireRef.current.rotation.set(t * -0.1, t * -0.2, 0);
  });

  return (
    <group>
      {/* Inner Solid Energy Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <TorusKnot ref={knotRef} args={[1, 0.3, 128, 32]} scale={0.8}>
          <MeshDistortMaterial
            color={color}
            speed={speed}
            distort={0.4}
            radius={1}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </TorusKnot>
      </Float>

      <TorusKnot ref={wireRef} args={[1.2, 0.4, 100, 16]}>
        <MeshWobbleMaterial
          color={color}
          wireframe
          transparent
          opacity={0.2}
          factor={0.5}
          speed={speed}
        />
      </TorusKnot>
    </group>
  );
}

export default function AgentCore3D({ pressure, context }) {
  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden bg-gradient-to-b from-card to-app border border-borderCol">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} color="#81a1c1" />
        <NeuralWaveform pressure={pressure} context={context} />
      </Canvas>
    </div>
  );
}
