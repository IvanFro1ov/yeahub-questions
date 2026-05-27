import defaultIcon from "../assets/images/icon.svg";

export const mapSpecializationToFilterItem = (specialization) => ({
  value: String(specialization.id),
  label: specialization.title,
});

export const mapSkillToFilterItem = (skill) => ({
  value: String(skill.id),
  label: skill.title,
  icon: skill.imageSrc || defaultIcon,
});
