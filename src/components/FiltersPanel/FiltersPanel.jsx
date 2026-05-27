import { useEffect, useMemo, useState } from "react";

import styles from "./styles.module.css";
import { staticQuestionFilterGroups } from "../../shared/config/questionFilters.js";
import { getSpecializations } from "../../shared/api/specializations.js";
import { getSkills } from "../../shared/api/skills.js";
import {
  isCatalogSkill,
  isCatalogSpecialization,
} from "../../shared/lib/filterCatalogItems.js";
import {
  mapSkillToFilterItem,
  mapSpecializationToFilterItem,
} from "../../shared/lib/mapFilterItems.js";
import { FilterList } from "../FilterList/FilterList.jsx";
import { SearchInput } from "../../shared/ui/SearchInput/SearchInput.jsx";

const enrichSingleFilterItems = (items, filterKey, selectedFilters, onToggle) =>
  items.map((item) => ({
    ...item,
    active: selectedFilters[filterKey] === item.value,
    onClick: () => onToggle(filterKey, item.value),
  }));

const enrichSpecializationItems = (items, selectedFilters, onSpecializationToggle) =>
  items.map((item) => ({
    ...item,
    active: selectedFilters.specialization === item.value,
    onClick: () => onSpecializationToggle(item.value, item.label),
  }));

const enrichSkillItems = (items, selectedSkills, onSkillToggle) =>
  items.map((item) => ({
    ...item,
    active: selectedSkills.includes(item.value),
    onClick: () => onSkillToggle(item.value),
  }));

// После выбора специализации показываем только навыки, связанные с ней.
const filterSkillsBySpecialization = (skills, specializationId) => {
  if (!specializationId) return skills;

  return skills.filter((skill) =>
    skill.specializations?.some(
      (specialization) => String(specialization.id) === specializationId,
    ),
  );
};

export const FiltersPanel = ({
  searchQuery,
  onSearchChange,
  selectedFilters,
  onSpecializationToggle,
  onSkillToggle,
  onFilterToggle,
  className = "",
}) => {
  const [specializations, setSpecializations] = useState([]);
  const [skills, setSkills] = useState([]);
  const [isSpecializationsLoading, setIsSpecializationsLoading] = useState(true);
  const [isSkillsLoading, setIsSkillsLoading] = useState(true);
  const [specializationsError, setSpecializationsError] = useState("");
  const [skillsError, setSkillsError] = useState("");

  useEffect(() => {
    const loadSpecializations = async () => {
      try {
        setIsSpecializationsLoading(true);
        setSpecializationsError("");

        const data = await getSpecializations();
        setSpecializations(
          data
            .filter(isCatalogSpecialization)
            .map(mapSpecializationToFilterItem),
        );
      } catch (error) {
        setSpecializationsError(error.message);
      } finally {
        setIsSpecializationsLoading(false);
      }
    };

    loadSpecializations();
  }, []);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        setIsSkillsLoading(true);
        setSkillsError("");

        const data = await getSkills();
        setSkills(data.filter(isCatalogSkill));
      } catch (error) {
        setSkillsError(error.message);
      } finally {
        setIsSkillsLoading(false);
      }
    };

    loadSkills();
  }, []);

  const visibleSkills = useMemo(
    () => filterSkillsBySpecialization(skills, selectedFilters.specialization),
    [skills, selectedFilters.specialization],
  );

  const skillItems = useMemo(
    () =>
      enrichSkillItems(
        visibleSkills.map(mapSkillToFilterItem),
        selectedFilters.skills,
        onSkillToggle,
      ),
    [visibleSkills, selectedFilters.skills, onSkillToggle],
  );

  const filterGroups = useMemo(
    () => [
      {
        title: "Специализация",
        items: enrichSpecializationItems(
          specializations,
          selectedFilters,
          onSpecializationToggle,
        ),
        visibleCount: 5,
        isLoading: isSpecializationsLoading,
        errorMessage: specializationsError,
      },
      {
        title: "Навыки",
        items: skillItems,
        visibleCount: 8,
        isLoading: isSkillsLoading,
        errorMessage: skillsError,
      },
      ...staticQuestionFilterGroups.map((group) => ({
        ...group,
        items: enrichSingleFilterItems(
          group.items,
          group.filterKey,
          selectedFilters,
          onFilterToggle,
        ),
      })),
    ],
    [
      specializations,
      skillItems,
      isSpecializationsLoading,
      isSkillsLoading,
      specializationsError,
      skillsError,
      selectedFilters,
      onSpecializationToggle,
      onFilterToggle,
    ],
  );

  return (
    <aside className={`${styles.filtersPanel} ${className}`.trim()}>
      <SearchInput
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div className={styles.filterGroups}>
        {filterGroups.map((group) => (
          <FilterList
            key={group.title}
            title={group.title}
            items={group.items}
            visibleCount={group.visibleCount}
            isLoading={group.isLoading}
            errorMessage={group.errorMessage}
          />
        ))}
      </div>
    </aside>
  );
};
