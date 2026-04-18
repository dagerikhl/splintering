import { useShardStore } from "@/store/useShardStore";
import styles from "./InfoPanel.module.scss";
import { InfoPanelField } from "./InfoPanelField";
import { InfoPanelHeader } from "./InfoPanelHeader";

const STATUS_DESCRIPTIONS: Record<string, string> = {
  intact: "Intact",
  splintered: "Splintered",
  combined: "Combined into Harmony",
  unknown: "Unknown",
};

export const InfoPanel = () => {
  const selectedShard = useShardStore((s) => s.selectedShard);
  const selectShard = useShardStore((s) => s.selectShard);

  const panelStyle = {
    borderColor: selectedShard?.color.primary ?? "#333",
    boxShadow: selectedShard
      ? `0 0 24px ${selectedShard.color.primary}33`
      : "0 4px 20px rgba(0,0,0,0.5)",
  };

  return (
    <div className={styles.panel} style={panelStyle}>
      {selectedShard === null ? (
        <p className={styles.hint}>Click a shard to learn more</p>
      ) : (
        <>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => selectShard(null)}
            onKeyDown={(e) => e.key === "Enter" && selectShard(null)}
            aria-label="Close"
          >
            ×
          </button>
          <InfoPanelHeader shard={selectedShard} />
          <InfoPanelField label="Vessel" value={selectedShard.vessel} />
          <InfoPanelField label="World" value={selectedShard.world} />
          <InfoPanelField
            label="Status"
            value={STATUS_DESCRIPTIONS[selectedShard.status] ?? "Unknown"}
          />
          <InfoPanelField label="Intent" value={selectedShard.intent} />
          <hr className={styles.divider} />
          <p className={styles.lore}>{selectedShard.lore}</p>
        </>
      )}
    </div>
  );
};
