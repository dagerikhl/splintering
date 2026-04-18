import type { Shard, ShardStatus } from "@/types/shard";
import { Html } from "@react-three/drei";
import styles from "./ShardLabel.module.scss";

interface Props {
  shard: Shard;
  position: [number, number, number];
}

const STATUS_SYMBOLS: Record<ShardStatus, string> = {
  intact: "◆",
  splintered: "✦",
  combined: "⬡",
  unknown: "◇",
};

export const ShardLabel = ({ shard, position }: Props) => {
  const symbol = STATUS_SYMBOLS[shard.status] ?? "◇";
  return (
    <Html
      position={position}
      center
      distanceFactor={12}
      occlude
      style={{ pointerEvents: "none" }}
      zIndexRange={[0, 0]}
    >
      <div
        className={styles.label}
        style={{
          color: shard.color.primary,
          textShadow: `0 0 10px ${shard.color.primary}, 0 0 20px ${shard.color.primary}`,
        }}
      >
        <span className={styles.symbol}>{symbol}</span> {shard.name}
      </div>
    </Html>
  );
};
