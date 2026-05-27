import { useMemo, useState } from "react";

import styles from "./styles.module.css";
import { FilterButton } from "../../shared/ui/FilterButton/FilterButton.jsx";

export const FilterList = ({
  title,
  items,
  visibleCount = null,
  isLoading = false,
  errorMessage = "",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasVisibleLimit = visibleCount !== null;

  const visibleItems = useMemo(() => {
    if (!hasVisibleLimit) return items;
    if (isExpanded) return items;
    return items.slice(0, visibleCount);
  }, [hasVisibleLimit, isExpanded, items, visibleCount]);

  const canExpand =
    !isLoading &&
    !errorMessage &&
    hasVisibleLimit &&
    items.length > visibleCount;

  return (
    <section className={styles.filterList}>
      {title && <h3 className={styles.title}>{title}</h3>}

      {isLoading && <p className={styles.message}>Загрузка...</p>}

      {errorMessage && <p className={styles.message}>{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <div className={styles.list}>
          {visibleItems.map((item) => (
            <FilterButton
              key={item.value}
              iconSrc={item.icon}
              active={item.active}
              onClick={item.onClick}
            >
              {item.label}
            </FilterButton>
          ))}
        </div>
      )}

      {canExpand && (
        <button
          className={styles.showAllButton}
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? "Скрыть" : "Посмотреть все"}
        </button>
      )}
    </section>
  );
};
