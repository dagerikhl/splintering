import { useShardStore } from "@/store/useShardStore";
import { useFrame } from "@react-three/fiber";

// Duration (seconds) for a full Whole → Shattered playthrough.
const PLAY_DURATION_S = 3.5;

export const SplinterTimeline = () => {
  useFrame((_, delta) => {
    const state = useShardStore.getState();
    if (!state.playing) return;

    const next = state.splinterProgress + delta / PLAY_DURATION_S;
    if (next >= 1) {
      useShardStore.setState({ splinterProgress: 1, playing: false });
    } else {
      useShardStore.setState({ splinterProgress: next });
    }
  });

  return null;
};
