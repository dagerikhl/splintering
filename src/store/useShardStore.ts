import type { Shard } from "@/types/shard";
import { create } from "zustand";

interface ShardStore {
  selectedShard: Shard | null;
  hoveredShardId: string | null;
  indexOpen: boolean;
  // Timeline of the splintering: 0 = whole Adonalsium, 1 = fully shattered into the 16 orbits
  splinterProgress: number;
  playing: boolean;
  selectShard: (shard: Shard | null) => void;
  hoverShard: (id: string | null) => void;
  toggleIndex: () => void;
  setIndexOpen: (open: boolean) => void;
  setSplinterProgress: (value: number) => void;
  togglePlay: () => void;
  setPlaying: (playing: boolean) => void;
  resetTimeline: () => void;
}

export const useShardStore = create<ShardStore>((set) => ({
  selectedShard: null,
  hoveredShardId: null,
  indexOpen: false,
  splinterProgress: 1,
  playing: false,
  selectShard: (shard) => set({ selectedShard: shard }),
  hoverShard: (id) => set({ hoveredShardId: id }),
  toggleIndex: () => set((s) => ({ indexOpen: !s.indexOpen })),
  setIndexOpen: (indexOpen) => set({ indexOpen }),
  setSplinterProgress: (splinterProgress) =>
    set({ splinterProgress: Math.max(0, Math.min(1, splinterProgress)) }),
  togglePlay: () =>
    set((s) => {
      // If finished, Play restarts from 0.
      if (!s.playing && s.splinterProgress >= 1) {
        return { playing: true, splinterProgress: 0 };
      }
      return { playing: !s.playing };
    }),
  setPlaying: (playing) => set({ playing }),
  resetTimeline: () => set({ splinterProgress: 0, playing: false }),
}));
