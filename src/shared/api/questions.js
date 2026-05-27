import { API_BASE_URL, fetchJson } from "./base.js";
import { buildQuestionsQueryParams } from "../lib/buildQuestionsQueryParams.js";

export const getPublicQuestions = async ({
  page = 1,
  limit = 3,
  search = "",
  filters = {},
} = {}) => {
  const params = buildQuestionsQueryParams({
    page,
    limit,
    search,
    filters,
  });

  return fetchJson(
    `${API_BASE_URL}/questions/public-questions?${params.toString()}`,
  );
};
