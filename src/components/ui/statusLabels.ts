import type { ShardStatus } from "@/types/shard";

export const STATUS_BADGE_LABELS: Record<ShardStatus, string> = {
  intact: "Intact",
  splintered: "Splintered",
  combined: "Combined",
  unknown: "Unknown",
};

export const STATUS_DESCRIPTIONS: Record<ShardStatus, string> = {
  intact: "Intact",
  splintered: "Splintered",
  combined: "Combined into Harmony",
  unknown: "Unknown",
};

export const STATUS_BADGE_COLORS: Record<ShardStatus, string> = {
  intact: "#4ade80",
  splintered: "#f87171",
  combined: "#60a5fa",
  unknown: "#a3a3a3",
};
