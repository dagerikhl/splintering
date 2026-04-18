import type { Shard } from "@/types/shard";
import { create } from "zustand";

interface ShardStore {
  selectedShard: Shard | null;
  hoveredShardId: string | null;
  indexOpen: boolean;
  selectShard: (shard: Shard | null) => void;
  hoverShard: (id: string | null) => void;
  toggleIndex: () => void;
  setIndexOpen: (open: boolean) => void;
}

export const useShardStore = create<ShardStore>((set) => ({
  selectedShard: null,
  hoveredShardId: null,
  indexOpen: false,
  selectShard: (shard) => set({ selectedShard: shard }),
  hoverShard: (id) => set({ hoveredShardId: id }),
  toggleIndex: () => set((s) => ({ indexOpen: !s.indexOpen })),
  setIndexOpen: (indexOpen) => set({ indexOpen }),
}));
