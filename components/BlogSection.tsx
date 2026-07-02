'use client';

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Article } from '@/lib/types';
import { getCategory, ARTICLE_CATEGORIES } from '@/lib/utils';
import BlogCard from './BlogCard';

const ALL_FILTERS = ['All', ...ARTICLE_CATEGORIES];

async function fetchArticles(): Promise<Article[]> {
  const res = await fetch('/api/articles');
  if (!res.ok) {
    throw new Error('Failed to load articles');
  }
  return res.json();
}

interface BlogSectionProps {
  initialArticles: Article[];
  startIndex: number;
}

export default function BlogSection({ initialArticles, startIndex }: BlogSectionProps) {
  const [selected, setSelected] = useState('All');
  const [search, setSearch] = useState('');

  const { data: articles = initialArticles } = useQuery({
    queryKey: ['articles'],
    queryFn: fetchArticles,
    initialData: initialArticles,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const decoratedArticles = useMemo(
    () =>
      articles.map((article, index) => ({
        article,
        category: getCategory(startIndex + index),
      })),
    [articles, startIndex]
  );

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return decoratedArticles.filter(({ article, category }) => {
      const categoryMatch = selected === 'All' || category === selected;
      const searchMatch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [decoratedArticles, search, selected]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Editorial collection</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
            Discover the latest thinking from our contributors.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Search, filter, and explore stories across modern design, culture, and lifestyle with a polished responsive layout.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Search posts</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search posts"
              className="w-full rounded-full border border-slate-800/90 bg-slate-900/90 px-5 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelected('All');
            }}
            className="rounded-full border border-slate-700/80 bg-slate-900/80 px-5 py-3 text-sm text-slate-300 transition hover:border-cyan-300 hover:text-cyan-100"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {ALL_FILTERS.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selected === category
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_0_1px_rgba(125,211,252,0.2)]'
                : 'border border-slate-800/90 bg-slate-900/90 text-slate-300 hover:border-cyan-400 hover:text-slate-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredArticles.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-slate-800/70 bg-slate-900/70 px-8 py-16 text-center text-slate-500">
          <p className="text-lg font-medium">No articles match your search.</p>
          <p className="mt-3 text-sm">Try a different keyword or clear the filters to browse all stories.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredArticles.map(({ article, category }) => (
            <BlogCard
              key={article.id}
              article={article}
              category={category.toUpperCase()}
            />
          ))}
        </div>
      )}
    </section>
  );
}
