import type { Shard } from "@/types/shard";
import type { SphericalPosition } from "@/utils/fibonacciSphere";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";
import { ShardLabel } from "./ShardLabel";
import { ShardMesh } from "./ShardMesh";

interface Props {
  shard: Shard;
  position: SphericalPosition;
  index: number;
}

const LABEL_Y_OFFSET = 0.6;

export const ShardOrbit = ({ shard, position, index }: Props) => {
  const orbitRef = useRef<Group>(null!);
  // Spread shards across 7 speed tiers so neighbours don't rotate in lockstep.
  const orbitSpeed = 0.012 + (index % 7) * 0.004;
  const tiltAngle = (index / 16) * Math.PI * 0.8;

  useFrame((_, delta) => {
    orbitRef.current.rotation.y += delta * orbitSpeed;
  });

  const meshPosition = useMemo<[number, number, number]>(
    () => [position.x, position.y, position.z],
    [position.x, position.y, position.z],
  );
  const labelPosition = useMemo<[number, number, number]>(
    () => [position.x, position.y + LABEL_Y_OFFSET, position.z],
    [position.x, position.y, position.z],
  );

  return (
    <group rotation={[tiltAngle, 0, 0]}>
      <group ref={orbitRef}>
        <ShardMesh shard={shard} position={meshPosition} />
        <ShardLabel shard={shard} position={labelPosition} />
      </group>
    </group>
  );
};
