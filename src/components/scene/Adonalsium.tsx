import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

export const Adonalsium = () => {
  const outerRef = useRef<Mesh>(null!);

  useFrame((_, delta) => {
    outerRef.current.rotation.y -= delta * 0.07;
    outerRef.current.rotation.x += delta * 0.03;
  });

  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[1.2, 3]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#c8e8ff"
          emissiveIntensity={0.8}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.7, 2]} />
        <meshStandardMaterial
          color="#aaddff"
          emissive="#aaddff"
          emissiveIntensity={0.4}
          wireframe={true}
          transparent={true}
          opacity={0.5}
        />
      </mesh>
    </group>
  );
};
