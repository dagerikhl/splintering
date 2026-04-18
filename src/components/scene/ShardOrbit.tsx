import { useShardStore } from "@/store/useShardStore";
import type { Shard } from "@/types/shard";
import type { SphericalPosition } from "@/utils/fibonacciSphere";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { type Group, Quaternion, Vector3 } from "three";
import { ShardLabel } from "./ShardLabel";
import { ShardMesh } from "./ShardMesh";

interface Props {
  shard: Shard;
  position: SphericalPosition;
  index: number;
}

const UP = new Vector3(0, 1, 0);

// Radial position as a fraction of the fibonacci orbit radius.
// At progress 0, shards are tightly clustered at ~0.25 * orbit radius (≈ 1.5 units —
// packed around Adonalsium's ~1.7 shell so tips graze its surface and the 16
// radially-oriented crystals read as a single faceted whole).
// At progress 1, shards reach their full fibonacci positions.
const ASSEMBLED_RADIUS_FRAC = 0.25;
const SPLINTERED_RADIUS_FRAC = 1.0;

const LABEL_Y_OFFSET = 0.65;

export const ShardOrbit = ({ shard, position, index }: Props) => {
  const orbitRef = useRef<Group>(null!);
  const shardPosRef = useRef<Group>(null!);
  // Spread shards across 7 speed tiers so neighbours don't rotate in lockstep.
  const orbitSpeed = 0.012 + (index % 7) * 0.004;
  const tiltAngle = (index / 16) * Math.PI * 0.8;

  // Orient the shard so its local +Y (crystal long axis) points outward along
  // its radial direction. At every progress step the shard keeps this orientation;
  // only its radial distance changes.
  const radialQuat = useMemo(() => {
    const dir = new Vector3(position.x, position.y, position.z).normalize();
    return new Quaternion().setFromUnitVectors(UP, dir);
  }, [position.x, position.y, position.z]);

  const labelPosition = useMemo<[number, number, number]>(() => [0, LABEL_Y_OFFSET, 0], []);

  useFrame((_, delta) => {
    const { splinterProgress } = useShardStore.getState();
    const fraction =
      ASSEMBLED_RADIUS_FRAC + (SPLINTERED_RADIUS_FRAC - ASSEMBLED_RADIUS_FRAC) * splinterProgress;

    shardPosRef.current.position.set(
      position.x * fraction,
      position.y * fraction,
      position.z * fraction,
    );
    // Only orbit once splintered — scaled smoothly by progress.
    orbitRef.current.rotation.y += delta * orbitSpeed * splinterProgress;
  });

  return (
    <group rotation={[tiltAngle, 0, 0]}>
      <group ref={orbitRef}>
        <group ref={shardPosRef} quaternion={radialQuat}>
          <ShardMesh shard={shard} position={[0, 0, 0]} />
          <ShardLabel shard={shard} position={labelPosition} />
        </group>
      </group>
    </group>
  );
};
