export const initialQuestionFilters = {
  specialization: null,
  skills: [],
  complexity: null,
  rate: null,
  status: null,
};

export const toggleSingleQuestionFilter = (currentFilters, filterKey, value) => ({
  ...currentFilters,
  [filterKey]: currentFilters[filterKey] === value ? null : value,
});

export const toggleSkillFilter = (currentFilters, skillId) => {
  const isSelected = currentFilters.skills.includes(skillId);

  return {
    ...currentFilters,
    skills: isSelected
      ? currentFilters.skills.filter((id) => id !== skillId)
      : [...currentFilters.skills, skillId],
  };
};

export const getQuestionsPanelTitle = (specializationLabel) => {
  if (specializationLabel) {
    return `Вопросы ${specializationLabel}`;
  }

  return "Вопросы";
};
