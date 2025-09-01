import axios from "axios";

const API_KEY = "791410aa55054ca6b7a431efb99e1578"; // вставь свой ключ от https://newsapi.org
const BASE_URL = "https://newsapi.org/v2";

export const newsApi = axios.create({
  baseURL: BASE_URL,
});

export const getTopHeadlines = async (
  page: number,
  category?: string,
  q?: string
) => {
  const res = await newsApi.get(`/top-headlines`, {
    params: {
      country: "us",
      pageSize: 10,
      page,
      category,
      q: q,
      apiKey: API_KEY,
    },
  });
  if (res.data.articles.length <= 0) {
    return res.data.sources;
  }
  return res.data.articles;
};
