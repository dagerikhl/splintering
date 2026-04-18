import { SHARDS } from "@/data/shards";
import { useShardStore } from "@/store/useShardStore";
import type { Shard, ShardStatus } from "@/types/shard";
import { useMemo } from "react";
import styles from "./ShardIndex.module.scss";
import { STATUS_BADGE_COLORS, STATUS_BADGE_LABELS } from "./statusLabels";

const ROMAN_NUMERALS = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
];

const STATUS_ORDER: ShardStatus[] = ["intact", "combined", "splintered", "unknown"];

interface IndexedShard extends Shard {
  roman: string;
}

export const ShardIndex = () => {
  const indexOpen = useShardStore((s) => s.indexOpen);
  const toggleIndex = useShardStore((s) => s.toggleIndex);
  const setIndexOpen = useShardStore((s) => s.setIndexOpen);
  const selectedShard = useShardStore((s) => s.selectedShard);
  const selectShard = useShardStore((s) => s.selectShard);

  const grouped = useMemo(() => groupShards(SHARDS), []);

  const handleSelect = (shard: Shard) => {
    selectShard(shard);
  };

  return (
    <>
      <button
        type="button"
        className={`${styles.toggleButton} ${indexOpen ? styles.toggleButtonHidden : ""}`}
        onClick={toggleIndex}
        aria-label={indexOpen ? "Close Codex" : "Open Codex"}
        aria-expanded={indexOpen}
      >
        <span className={styles.toggleRoman}>XVI</span>
        <span className={styles.toggleLabel}>Codex</span>
      </button>

      <aside
        className={`${styles.drawer} ${indexOpen ? styles.open : ""}`}
        aria-hidden={!indexOpen}
      >
        <div className={styles.drawerInner}>
          <header className={styles.header}>
            <p className={styles.headerEyebrow}>Of Adonalsium</p>
            <h2 className={styles.headerTitle}>The Sixteen</h2>
            <p className={styles.headerSubtitle}>
              Fragments of a shattered god, scattered across the Cosmere.
            </p>
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setIndexOpen(false)}
              aria-label="Close index"
            >
              Close
            </button>
          </header>

          <ul className={styles.list}>
            {STATUS_ORDER.map((status) => {
              const entries = grouped[status];
              if (entries.length === 0) return null;
              return (
                <li key={status} className={styles.group}>
                  <p className={styles.groupLabel}>{STATUS_BADGE_LABELS[status]}</p>
                  <ul className={styles.list} style={{ padding: 0, overflow: "visible" }}>
                    {entries.map((shard) => {
                      const isSelected = selectedShard?.id === shard.id;
                      return (
                        <li key={shard.id}>
                          <button
                            type="button"
                            className={`${styles.item} ${isSelected ? styles.selected : ""}`}
                            style={
                              isSelected ? { borderLeftColor: shard.color.primary } : undefined
                            }
                            onClick={() => handleSelect(shard)}
                          >
                            <span className={styles.itemRoman}>{shard.roman}</span>
                            <span className={styles.itemMain}>
                              <span
                                className={styles.itemName}
                                style={{ color: isSelected ? shard.color.primary : undefined }}
                              >
                                {shard.name}
                              </span>
                              <span className={styles.itemIntent}>{shard.intent}</span>
                            </span>
                            <span
                              className={styles.itemDot}
                              style={{ background: STATUS_BADGE_COLORS[shard.status] }}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>

          <footer className={styles.footer}>
            <span>16 Shards</span>
            <span>Recorded</span>
          </footer>
        </div>
      </aside>
    </>
  );
};

const groupShards = (shards: readonly Shard[]): Record<ShardStatus, IndexedShard[]> => {
  const groups: Record<ShardStatus, IndexedShard[]> = {
    intact: [],
    combined: [],
    splintered: [],
    unknown: [],
  };
  shards.forEach((shard, i) => {
    groups[shard.status].push({ ...shard, roman: ROMAN_NUMERALS[i] ?? "—" });
  });
  return groups;
};
