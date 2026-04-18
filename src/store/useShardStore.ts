import type { Shard } from "@/types/shard";
import { create } from "zustand";

interface ShardStore {
  selectedShard: Shard | null;
  hoveredShardId: string | null;
  selectShard: (shard: Shard | null) => void;
  hoverShard: (id: string | null) => void;
}

export const useShardStore = create<ShardStore>((set) => ({
  selectedShard: null,
  hoveredShardId: null,
  selectShard: (shard) => set({ selectedShard: shard }),
  hoverShard: (id) => set({ hoveredShardId: id }),
}));
