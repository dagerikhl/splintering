import { SceneCanvas } from "@/components/scene/SceneCanvas";
import { InfoPanel } from "@/components/ui/InfoPanel";
import { ShardIndex } from "@/components/ui/ShardIndex";
import { TimelinePanel } from "@/components/ui/TimelinePanel";
import styles from "./App.module.scss";

export const App = () => (
  <div className={styles.root}>
    <SceneCanvas />
    <header className={styles.title}>
      <span className={styles.titleMain}>Shards of Adonalsium</span>
      <span className={styles.titleRule} />
      <span className={styles.titleSubtitle}>A Cosmere Atlas</span>
    </header>
    <ShardIndex />
    <InfoPanel />
    <TimelinePanel />
  </div>
);
