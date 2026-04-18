export type ShardStatus = "intact" | "splintered" | "combined" | "unknown";

export type ShardAnimationState =
  | "idle"
  | "hovered"
  | "selected"
  | "splintering"
  | "splintered-anim";

export interface ShardCrystal {
  radialSegments: number;
  elongation: number;
}

export interface ShardColor {
  primary: string;
  secondary?: string;
}

export interface Shard {
  id: string;
  name: string;
  vessel: string;
  world: string;
  status: ShardStatus;
  intent: string;
  color: ShardColor;
  lore: string;
  crystal: ShardCrystal;
}
