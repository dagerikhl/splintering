import { useShardStore } from "@/store/useShardStore";
import type { Shard } from "@/types/shard";
import { useCallback, useState } from "react";

export const useShardHover = (shard: Shard) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverShard = useShardStore((s) => s.hoverShard);

  const onPointerOver = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      setIsHovered(true);
      hoverShard(shard.id);
      document.body.style.cursor = "pointer";
    },
    [shard.id, hoverShard],
  );

  const onPointerOut = useCallback(() => {
    setIsHovered(false);
    hoverShard(null);
    document.body.style.cursor = "auto";
  }, [hoverShard]);

  return { isHovered, onPointerOver, onPointerOut };
};
