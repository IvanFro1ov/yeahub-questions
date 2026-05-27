const appendComplexityRange = (params, complexityRange) => {
  const [from, to] = complexityRange.split("-").map(Number);

  if (Number.isNaN(from) || Number.isNaN(to)) return;

  // API принимает отдельные значения сложности, а в UI выбран диапазон.
  for (let value = from; value <= to; value += 1) {
    params.append("complexity", String(value));
  }
};

export const buildQuestionsQueryParams = ({
  page,
  limit,
  search = "",
  filters = {},
}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const normalizedSearch = search.trim();

  if (normalizedSearch) {
    params.set("title", normalizedSearch);
  }

  if (filters.specialization) {
    params.set("specializationId", filters.specialization);
  }

  if (filters.skills?.length) {
    filters.skills.forEach((skillId) => {
      params.append("skills", skillId);
    });
  }

  if (filters.rate) {
    params.set("rate", filters.rate);
  }

  if (filters.complexity) {
    appendComplexityRange(params, filters.complexity);
  }

  return params;
};
