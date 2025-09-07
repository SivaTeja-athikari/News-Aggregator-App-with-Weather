import { NEWS_API_KEY } from '@env';

export interface NewsArticle {
  title: string;
  description?: string;
  url: string;
}

export const getNews = async (country: string, category: string): Promise<NewsArticle[]> => {
  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${NEWS_API_KEY}`
    );
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    const data = await res.json();
    return data.articles || [];
  } catch (err) {
    console.error('News fetch error:', err);
    return [];
  }
};
