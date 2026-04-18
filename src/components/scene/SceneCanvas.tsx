import { OrbitControls, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { Adonalsium } from "./Adonalsium";
import { ShardRing } from "./ShardRing";
import { SplinterTimeline } from "./SplinterTimeline";

export const SceneCanvas = () => (
  <Canvas
    camera={{ position: [0, 2, 14], fov: 60 }}
    gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
    style={{ position: "absolute", inset: 0 }}
  >
    <ambientLight intensity={0.2} />
    <pointLight position={[0, 0, 0]} intensity={6} color="#c8e8ff" />
    <pointLight position={[8, 4, 4]} intensity={1.5} color="#ffffff" />

    <Stars radius={80} depth={60} count={5000} factor={4} saturation={0} fade speed={0.4} />

    <Suspense fallback={null}>
      <Adonalsium />
      <ShardRing />
    </Suspense>

    <SplinterTimeline />

    <OrbitControls
      enablePan={false}
      minDistance={5}
      maxDistance={22}
      autoRotate={true}
      autoRotateSpeed={0.4}
    />
  </Canvas>
);
