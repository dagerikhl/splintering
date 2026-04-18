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
      <p className={styles.eyebrow}>
        <span>Shard №{getShardNumber(shard.id)}</span>
        <span className={styles.eyebrowLine} />
      </p>
      <h2 className={styles.name}>{shard.name}</h2>
      <p className={styles.nameRomanized}>Of {shard.world}</p>
      <div className={styles.badgeRow}>
        <span className={styles.statusDot} style={{ background: statusColor }} />
        <span className={styles.statusLabel} style={{ color: statusColor }}>
          {statusLabel}
        </span>
      </div>
    </div>
  );
};

const SHARD_INDEX: Record<string, string> = {
  ambition: "I",
  autonomy: "II",
  cultivation: "III",
  devotion: "IV",
  dominion: "V",
  endowment: "VI",
  honor: "VII",
  humility: "VIII",
  invention: "IX",
  mercy: "X",
  odium: "XI",
  preservation: "XII",
  ruin: "XIII",
  valor: "XIV",
  virtuosity: "XV",
  whimsy: "XVI",
};

const getShardNumber = (id: string): string => SHARD_INDEX[id] ?? "—";
