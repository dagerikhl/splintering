import { SceneCanvas } from "@/components/scene/SceneCanvas";
import { InfoPanel } from "@/components/ui/InfoPanel";
import styles from "./App.module.scss";

export const App = () => (
  <div className={styles.root}>
    <SceneCanvas />
    <InfoPanel />
    <div className={styles.title}>Shards of Adonalsium</div>
  </div>
);
