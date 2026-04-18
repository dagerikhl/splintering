import { useShardStore } from "@/store/useShardStore";
import type { CSSProperties } from "react";
import styles from "./TimelinePanel.module.scss";

const PlayIcon = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <title>Play</title>
    <polygon points="3,1 13,7 3,13" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <title>Pause</title>
    <rect x="2" y="1" width="3.5" height="12" />
    <rect x="8.5" y="1" width="3.5" height="12" />
  </svg>
);

const ResetIcon = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <title>Reset</title>
    <path
      d="M7 2 A 5 5 0 1 1 2.5 5"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinecap="round"
    />
    <polygon points="4.5,1 0.5,3 4.5,5" />
  </svg>
);

export const TimelinePanel = () => {
  const splinterProgress = useShardStore((s) => s.splinterProgress);
  const playing = useShardStore((s) => s.playing);
  const setSplinterProgress = useShardStore((s) => s.setSplinterProgress);
  const togglePlay = useShardStore((s) => s.togglePlay);
  const resetTimeline = useShardStore((s) => s.resetTimeline);
  const setPlaying = useShardStore((s) => s.setPlaying);

  const handleScrub = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSplinterProgress(Number(event.target.value));
  };

  const handleScrubStart = () => {
    if (playing) setPlaying(false);
  };

  const percent = Math.round(splinterProgress * 100);
  const sliderStyle = { "--progress": `${percent}%` } as CSSProperties;

  return (
    <section className={styles.panel} aria-label="Splintering timeline">
      <p className={styles.caption}>
        <span className={styles.captionEm}>The Shattering</span>
      </p>

      <div className={styles.row}>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.button}
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={resetTimeline}
            aria-label="Reset to Whole"
          >
            <ResetIcon />
          </button>
        </div>

        <div className={styles.sliderWrap}>
          <input
            type="range"
            className={styles.slider}
            min={0}
            max={1}
            step={0.001}
            value={splinterProgress}
            onChange={handleScrub}
            onPointerDown={handleScrubStart}
            style={sliderStyle}
            aria-label="Splintering progress"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={splinterProgress}
          />
          <div className={styles.ticks}>
            <span>Whole</span>
            <span>Shattered</span>
          </div>
        </div>

        <span className={styles.progressReadout}>{percent}%</span>
      </div>
    </section>
  );
};
