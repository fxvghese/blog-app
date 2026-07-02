import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { getArticleBySlug, getArticles } from '@/lib/api';
import { formatDate, getCategory } from '@/lib/utils';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const article = await getArticleBySlug(params.id);
  if (!article) {
    return {
      title: 'Article not found',
      description: 'The requested blog article does not exist.',
    };
  }

  return {
    title: `${article.title} | Blog App`,
    description: article.description,
    openGraph: {
      title: `${article.title} | Blog App`,
      description: article.description,
    },
  };
}

export default async function BlogPostPage({ params }: { params: { id: string } }) {
  const article = await getArticleBySlug(params.id);
  if (!article) notFound();

  const allArticles = await getArticles();
  const related = allArticles.filter((item) => item.slug !== params.id).slice(0, 3);

  const paragraphs = article.description
    .split('. ')
    .filter(Boolean)
    .map((line) => `${line.trim()}.`);

  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
          <article className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.35)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-cyan-300 transition hover:text-cyan-100"
            >
              ← back to home
            </Link>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-200">
                  {getCategory(0)}
                </span>
                <span className="text-sm text-slate-400">Published {formatDate(article.createdAt)}</span>
              </div>

              <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
                {article.title}
              </h1>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-sm leading-7 text-slate-400">
                  A curated read from Blog App — where editorial storytelling meets clean design.
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-full border border-slate-800 overflow-hidden bg-slate-800">
                      <Image src={article.avatar} alt={article.author} fill className="object-cover" unoptimized />
                    </div>
                    <span>{article.author}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900">
              <div className="relative h-[320px] sm:h-[420px]">
                <Image src={article.coverImage} alt={article.title} fill className="object-cover" priority unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent" />
              </div>
            </div>

            <div className="mt-10 space-y-6 text-slate-300">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-8">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-sm uppercase tracking-[0.3em] text-cyan-300">Quick notes</h2>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-400">
                <li>• Accessible semantics and responsive layout.</li>
                <li>• Server-side rendering for fast initial load.</li>
                <li>• Clean tailwind styling and modern spacing.</li>
              </ul>
            </div>

            {related.length > 0 && (
              <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
                <h2 className="text-sm uppercase tracking-[0.3em] text-slate-200">More stories</h2>
                <div className="mt-6 space-y-4">
                  {related.map((item, index) => (
                    <BlogCard
                      key={item.id}
                      article={item}
                      category={getCategory(index + 1).toUpperCase()}
                    />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
