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

  const r = 0.28;
  const h = r * shard.crystal.elongation;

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

  const sharedMaterial = (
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
        <coneGeometry args={[r, h, shard.crystal.radialSegments, 1]} />
        {sharedMaterial}
      </mesh>
      <mesh ref={bottomRef} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[r, h * 0.6, shard.crystal.radialSegments, 1]} />
        {sharedMaterial}
      </mesh>
    </group>
  );
};
