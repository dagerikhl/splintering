import type { Shard } from "@/types/shard";
import styles from "./InfoPanelHeader.module.scss";
import { STATUS_BADGE_COLORS, STATUS_BADGE_LABELS } from "./statusLabels";

interface Props {
  shard: Shard;
}

export const InfoPanelHeader = ({ shard }: Props) => {
  const statusColor = STATUS_BADGE_COLORS[shard.status];
  const statusLabel = STATUS_BADGE_LABELS[shard.status];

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
