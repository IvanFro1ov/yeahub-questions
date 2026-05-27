import styles from "./styles.module.css";

export const Tag = ({ label, value }) => {
  return (
    <div className={styles.tag}>
      <span className={styles.label}>{label}:</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
};
