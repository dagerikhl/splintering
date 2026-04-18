import type { Shard } from "@/types/shard";
import type { SphericalPosition } from "@/utils/fibonacciSphere";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { ShardLabel } from "./ShardLabel";
import { ShardMesh } from "./ShardMesh";

interface Props {
  shard: Shard;
  position: SphericalPosition;
  index: number;
}

export const ShardOrbit = ({ shard, position, index }: Props) => {
  const orbitRef = useRef<Group>(null!);
  const orbitSpeed = 0.012 + (index % 7) * 0.004;
  const tiltAngle = (index / 16) * Math.PI * 0.8;

  useFrame((_, delta) => {
    orbitRef.current.rotation.y += delta * orbitSpeed;
  });

  const pos: [number, number, number] = [position.x, position.y, position.z];
  const labelPos: [number, number, number] = [position.x, position.y + 0.6, position.z];

  return (
    <group rotation={[tiltAngle, 0, 0]}>
      <group ref={orbitRef}>
        <ShardMesh shard={shard} position={pos} />
        <ShardLabel shard={shard} position={labelPos} />
      </group>
    </group>
  );
};
