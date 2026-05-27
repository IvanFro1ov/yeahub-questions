import { useEffect, useState } from "react";

import styles from "../pages/styles.module.css";
import { FiltersPanel } from "../components/FiltersPanel/FiltersPanel.jsx";
import { QuestionsPanel } from "../components/QuestionsPanel/QuestionsPanel.jsx";
import {
  initialQuestionFilters,
  toggleSingleQuestionFilter,
  toggleSkillFilter,
} from "../shared/lib/questionFiltersState.js";
import closeIcon from "../shared/assets/images/Close.svg";
import filterPanelStyles from "../components/FiltersPanel/styles.module.css";

const SEARCH_DEBOUNCE_MS = 400;

const filtersPanelProps = (
  searchQuery,
  setSearchQuery,
  selectedFilters,
  handleSpecializationToggle,
  handleSkillToggle,
  handleFilterToggle,
  extraClassName = "",
) => ({
  searchQuery,
  onSearchChange: setSearchQuery,
  selectedFilters,
  onSpecializationToggle: handleSpecializationToggle,
  onSkillToggle: handleSkillToggle,
  onFilterToggle: handleFilterToggle,
  className: extraClassName,
});

export const QuestionsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedFilters, setSelectedFilters] = useState(initialQuestionFilters);
  const [specializationLabel, setSpecializationLabel] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Debounce нужен, чтобы поиск не отправлял запрос на каждую введенную букву.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timerId);
  }, [searchQuery]);

  // На мобильных фильтры открываются как drawer, поэтому блокируем фоновой скролл.
  useEffect(() => {
    if (!isFiltersOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsFiltersOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isFiltersOpen]);

  const handleSpecializationToggle = (specializationId, label) => {
    setCurrentPage(1);

    const isDeselect = selectedFilters.specialization === specializationId;
    setSpecializationLabel(isDeselect ? null : label);

    setSelectedFilters((currentFilters) => ({
      ...currentFilters,
      specialization: isDeselect ? null : specializationId,
      skills: [],
    }));
  };

  const handleSkillToggle = (skillId) => {
    setCurrentPage(1);
    setSelectedFilters((currentFilters) => toggleSkillFilter(currentFilters, skillId));
  };

  const handleFilterToggle = (filterKey, value) => {
    setCurrentPage(1);
    setSelectedFilters((currentFilters) =>
      toggleSingleQuestionFilter(currentFilters, filterKey, value),
    );
  };

  const sharedFiltersProps = filtersPanelProps(
    searchQuery,
    setSearchQuery,
    selectedFilters,
    handleSpecializationToggle,
    handleSkillToggle,
    handleFilterToggle,
  );

  return (
    <main className={styles.main}>
      <div className={styles.questionsColumn}>
        <QuestionsPanel
          search={debouncedSearch}
          filters={selectedFilters}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          specializationLabel={specializationLabel}
          onOpenFilters={() => setIsFiltersOpen(true)}
        />
      </div>

      <div className={styles.filtersDesktop}>
        <FiltersPanel {...sharedFiltersProps} />
      </div>

      {isFiltersOpen && (
        <aside
          className={`${styles.filtersDrawer} ${styles.filtersDrawerOpen}`}
          aria-label="Фильтры вопросов"
        >
          <div className={styles.filtersDrawerHeader}>
            <button
              className={styles.filtersCloseButton}
              type="button"
              aria-label="Закрыть фильтры"
              onClick={() => setIsFiltersOpen(false)}
            >
              <img src={closeIcon} alt="" aria-hidden="true" />
            </button>
          </div>

          <div className={styles.filtersDrawerBody}>
            <FiltersPanel
              {...filtersPanelProps(
                searchQuery,
                setSearchQuery,
                selectedFilters,
                handleSpecializationToggle,
                handleSkillToggle,
                handleFilterToggle,
                filterPanelStyles.filtersPanelDrawer,
              )}
            />
          </div>
        </aside>
      )}
    </main>
  );
};
