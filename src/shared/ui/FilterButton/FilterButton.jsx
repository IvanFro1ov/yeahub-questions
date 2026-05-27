import styles from "./styles.module.css";
import defaultIcon from "../../assets/images/icon.svg";

export const FilterButton = ({
  children,
  iconSrc,
  active = false,
  type = "button",
  onClick,
}) => {
  return (
    <button
      className={`${styles.filterButton} ${active ? styles.active : ""}`}
      type={type}
      onClick={onClick}
    >
      {iconSrc && (
        <span className={styles.icon}>
          <img
            src={iconSrc}
            alt=""
            onError={(e) => {
              e.currentTarget.src = defaultIcon;
            }}
          />
        </span>
      )}

      <span className={styles.label}>{children}</span>
    </button>
  );
};
