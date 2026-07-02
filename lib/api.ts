import { Article } from './types';

const BASE_URL = 'https://6a46ae52a268c8be2ce83f26.mockapi.io';

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${BASE_URL}/articles`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug) ?? null;
}
