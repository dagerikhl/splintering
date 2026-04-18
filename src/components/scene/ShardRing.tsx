import { SHARDS } from "@/data/shards";
import { fibonacciSphere } from "@/utils/fibonacciSphere";
import { useMemo } from "react";
import { ShardOrbit } from "./ShardOrbit";

const ORBIT_RADIUS = 6;

export const ShardRing = () => {
  const positions = useMemo(() => fibonacciSphere(SHARDS.length, ORBIT_RADIUS), []);

  return (
    <group>
      {SHARDS.map((shard, index) => (
        <ShardOrbit key={shard.id} shard={shard} position={positions[index]!} index={index} />
      ))}
    </group>
  );
};
