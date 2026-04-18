import styles from "./InfoPanelField.module.scss";

interface Props {
  label: string;
  value: string;
}

export const InfoPanelField = ({ label, value }: Props) => (
  <div className={styles.field}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </div>
);
