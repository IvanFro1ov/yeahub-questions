const TEST_TITLE_PATTERN =
  /^(tmp|test\d*|тест\d*|проверка(\s*\d*)?|спека(\s*\d*)?|навык|newww+|postman|\d+)$/i;

const TEST_TITLE_KEYWORDS = /проверка|загл|dsdadada|цуе\d+/i;

const MIN_SKILL_DESCRIPTION_LENGTH = 40;

const isMeaningfulTitle = (title) => {
  const normalizedTitle = title?.trim() ?? "";

  if (normalizedTitle.length < 2) return false;
  if (/^\d+$/.test(normalizedTitle)) return false;
  if (TEST_TITLE_PATTERN.test(normalizedTitle)) return false;
  if (TEST_TITLE_KEYWORDS.test(normalizedTitle)) return false;

  return true;
};

export const isCatalogSpecialization = (specialization) => {
  if (specialization.createdBy != null) return false;
  if (!isMeaningfulTitle(specialization.title)) return false;

  const slug = specialization.slug?.trim() ?? "";
  if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(slug)) return false;

  return true;
};

export const isCatalogSkill = (skill) => {
  if (skill.createdBy != null) return false;
  if (!isMeaningfulTitle(skill.title)) return false;

  const hasSpecializations = (skill.specializations?.length ?? 0) > 0;
  const hasRichDescription =
    (skill.description?.trim().length ?? 0) >= MIN_SKILL_DESCRIPTION_LENGTH;

  return hasSpecializations || hasRichDescription;
};
