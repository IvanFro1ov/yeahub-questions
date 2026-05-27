export const API_BASE_URL = "https://api.yeatwork.ru";

export const fetchJson = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  return response.json();
};

export const fetchAllPaginated = async (endpoint, limit = 50) => {
  let page = 1;
  const allData = [];
  let total;

  // Справочники приходят постранично, поэтому собираем их полностью.
  do {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    const result = await fetchJson(`${API_BASE_URL}${endpoint}?${params}`);
    allData.push(...result.data);
    total = result.total;
    page += 1;
  } while (allData.length < total);

  return allData;
};
