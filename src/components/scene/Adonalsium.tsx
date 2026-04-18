import { useShardStore } from "@/store/useShardStore";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh, MeshStandardMaterial } from "three";

// When whole (progress 0), the shards themselves form the visible crystal —
// Adonalsium's core shines through them from within, and the wireframe shell
// stays nearly invisible so the assembled cluster dominates. As shards fly
// apart, the core dims and the shell emerges as a ghostly reminder of what was.
const CORE_EMISSIVE_WHOLE = 1.6;
const CORE_EMISSIVE_SHATTERED = 0.4;
const SHELL_EMISSIVE_WHOLE = 0.3;
const SHELL_EMISSIVE_SHATTERED = 0.35;
const SHELL_OPACITY_WHOLE = 0.1;
const SHELL_OPACITY_SHATTERED = 0.45;

export const Adonalsium = () => {
  const coreRef = useRef<Mesh>(null!);
  const shellRef = useRef<Mesh>(null!);

  useFrame((_, delta) => {
    const { splinterProgress } = useShardStore.getState();

    shellRef.current.rotation.y -= delta * 0.07;
    shellRef.current.rotation.x += delta * 0.03;

    const coreMat = coreRef.current.material as MeshStandardMaterial;
    const shellMat = shellRef.current.material as MeshStandardMaterial;

    coreMat.emissiveIntensity =
      CORE_EMISSIVE_WHOLE + (CORE_EMISSIVE_SHATTERED - CORE_EMISSIVE_WHOLE) * splinterProgress;
    shellMat.emissiveIntensity =
      SHELL_EMISSIVE_WHOLE + (SHELL_EMISSIVE_SHATTERED - SHELL_EMISSIVE_WHOLE) * splinterProgress;
    shellMat.opacity =
      SHELL_OPACITY_WHOLE + (SHELL_OPACITY_SHATTERED - SHELL_OPACITY_WHOLE) * splinterProgress;
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.2, 3]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#c8e8ff"
          emissiveIntensity={CORE_EMISSIVE_WHOLE}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.7, 2]} />
        <meshStandardMaterial
          color="#aaddff"
          emissive="#aaddff"
          emissiveIntensity={SHELL_EMISSIVE_WHOLE}
          wireframe={true}
          transparent={true}
          opacity={SHELL_OPACITY_WHOLE}
        />
      </mesh>
    </group>
  );
};
