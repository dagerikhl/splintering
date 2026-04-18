import { useShardStore } from "@/store/useShardStore";
import styles from "./InfoPanel.module.scss";
import { InfoPanelField } from "./InfoPanelField";
import { InfoPanelHeader } from "./InfoPanelHeader";
import { STATUS_DESCRIPTIONS } from "./statusLabels";

export const InfoPanel = () => {
  const selectedShard = useShardStore((s) => s.selectedShard);
  const selectShard = useShardStore((s) => s.selectShard);

  if (selectedShard === null) {
    return (
      <div className={`${styles.panel} ${styles.panelEmpty}`}>
        <p className={styles.hint}>No shard chosen.</p>
        <p className={styles.hintHint}>Select a crystal · consult the Index</p>
      </div>
    );
  }

  const accentStyle = {
    boxShadow: `
      0 0 0 1px ${selectedShard.color.primary}22,
      0 20px 56px rgba(0, 0, 0, 0.65),
      inset 0 0 0 1px ${selectedShard.color.primary}18
    `,
  };

  return (
    <div className={styles.panel} style={accentStyle}>
      <button
        type="button"
        className={styles.closeButton}
        onClick={() => selectShard(null)}
        aria-label="Close"
      >
        ×
      </button>

      <InfoPanelHeader shard={selectedShard} />

      <div className={styles.fields}>
        <InfoPanelField label="Vessel" value={selectedShard.vessel} />
        <InfoPanelField label="World" value={selectedShard.world} />
        <InfoPanelField
          label="Status"
          value={STATUS_DESCRIPTIONS[selectedShard.status] ?? "Unknown"}
        />
        <InfoPanelField label="Intent" value={selectedShard.intent} />
      </div>

      <p className={styles.loreIntro}>Codex Entry</p>
      <p className={styles.lore}>{selectedShard.lore}</p>
    </div>
  );
};
