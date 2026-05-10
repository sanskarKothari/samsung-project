import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Grid } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

function Particles() {
  const ref = useRef();
  const sphere = random.inSphere(new Float32Array(3000), { radius: 15 });

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#81a1c1"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function GlobalEnvironment3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0f1115]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Particles />

        <Grid
          infiniteGrid
          fadeDistance={50}
          sectionColor="#242933"
          cellColor="#161920"
          position={[0, -2, 0]}
        />
      </Canvas>
    </div>
  );
}
