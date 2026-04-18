import type { ShardStatus } from "@/types/shard";

interface CrystalMaterialProps {
  emissiveIntensity: number;
  transmission: number;
  roughness: number;
  opacity: number;
}

export const crystalMaterialProps = (status: ShardStatus): CrystalMaterialProps => {
  switch (status) {
    case "intact":
      return { emissiveIntensity: 1.0, transmission: 0.6, roughness: 0.05, opacity: 1.0 };
    case "combined":
      return { emissiveIntensity: 0.7, transmission: 0.5, roughness: 0.1, opacity: 1.0 };
    case "splintered":
      return { emissiveIntensity: 0.2, transmission: 0.2, roughness: 0.45, opacity: 0.75 };
    case "unknown":
      return { emissiveIntensity: 0.8, transmission: 0.4, roughness: 0.15, opacity: 1.0 };
  }
};
