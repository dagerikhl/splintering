import { useShardHover } from "@/hooks/useShardHover";
import { useShardStore } from "@/store/useShardStore";
import type { Shard } from "@/types/shard";
import { crystalMaterialProps } from "@/utils/colorUtils";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, type Mesh } from "three";

interface Props {
  shard: Shard;
  position: [number, number, number];
}

export const ShardMesh = ({ shard, position }: Props) => {
  const topRef = useRef<Mesh>(null!);
  const bottomRef = useRef<Mesh>(null!);
  const scaleRef = useRef(1.0);

  const { isHovered, onPointerOver, onPointerOut } = useShardHover(shard);
  const selectShard = useShardStore((s) => s.selectShard);
  const selectedShard = useShardStore((s) => s.selectedShard);
  const isSelected = selectedShard?.id === shard.id;

  const matProps = useMemo(() => crystalMaterialProps(shard.status), [shard.status]);
  const color = useMemo(() => new Color(shard.color.primary), [shard.color.primary]);

  const crystalRadius = 0.28;
  const topConeHeight = crystalRadius * shard.crystal.elongation;
  const bottomConeHeight = topConeHeight * 0.6;

  useFrame((_, delta) => {
    const targetScale = isHovered || isSelected ? 1.6 : 1.0;
    scaleRef.current += (targetScale - scaleRef.current) * Math.min(delta * 8, 1);
    const s = scaleRef.current;

    if (topRef.current?.parent) {
      topRef.current.rotation.y += delta * 0.5;
      topRef.current.rotation.x += delta * 0.2;
      topRef.current.parent.scale.set(s, s, s);
    }
  });

  const emissiveIntensity =
    isHovered || isSelected ? matProps.emissiveIntensity * 2.5 : matProps.emissiveIntensity;

  // Each cone gets its own MeshPhysicalMaterial instance — identical props, not a shared reference.
  const crystalMaterial = (
    <meshPhysicalMaterial
      color={color}
      emissive={color}
      emissiveIntensity={emissiveIntensity}
      roughness={matProps.roughness}
      metalness={0.05}
      transmission={matProps.transmission}
      ior={1.5}
      transparent={matProps.opacity < 1}
      opacity={matProps.opacity}
      thickness={0.5}
    />
  );

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        selectShard(isSelected ? null : shard);
      }}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <mesh ref={topRef}>
        <coneGeometry args={[crystalRadius, topConeHeight, shard.crystal.radialSegments, 1]} />
        {crystalMaterial}
      </mesh>
      <mesh ref={bottomRef} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[crystalRadius, bottomConeHeight, shard.crystal.radialSegments, 1]} />
        {crystalMaterial}
      </mesh>
    </group>
  );
};
