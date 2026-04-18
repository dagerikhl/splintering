import type { Shard, ShardStatus } from "@/types/shard";
import styles from "./InfoPanelHeader.module.scss";

const STATUS_LABELS: Record<ShardStatus, string> = {
  intact: "Intact",
  splintered: "Splintered",
  combined: "Combined",
  unknown: "Unknown",
};

const STATUS_COLORS: Record<ShardStatus, string> = {
  intact: "#4ade80",
  splintered: "#f87171",
  combined: "#60a5fa",
  unknown: "#a3a3a3",
};

interface Props {
  shard: Shard;
}

export const InfoPanelHeader = ({ shard }: Props) => {
  const statusColor = STATUS_COLORS[shard.status];
  const statusLabel = STATUS_LABELS[shard.status];

  return (
    <div className={styles.header}>
      <h2
        className={styles.name}
        style={{
          color: shard.color.primary,
          textShadow: `0 0 12px ${shard.color.primary}`,
        }}
      >
        {shard.name}
      </h2>
      <div className={styles.badge} style={{ borderColor: statusColor, color: statusColor }}>
        {statusLabel}
      </div>
    </div>
  );
};
