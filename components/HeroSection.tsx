import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/types';
import { formatDate, getCategory } from '@/lib/utils';

interface HeroSectionProps {
  featured: Article;
  highlights: Article[];
}

export default function HeroSection({ featured, highlights }: HeroSectionProps) {
  return (
    <section className="overflow-hidden border-b border-slate-800/70 bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.4fr_0.6fr]">
          <Link
            href={`/blog/${featured.slug}`}
            className="group relative overflow-hidden rounded-[36px] border border-slate-800 bg-slate-900/90 shadow-[0_45px_90px_rgba(15,23,42,0.4)]"
          >
            <div className="relative h-[420px] sm:h-[520px]">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                priority
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-8 text-slate-100">
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-300">
                {getCategory(0)}
              </div>
              <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
                {featured.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {featured.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>{formatDate(featured.createdAt)}</span>
                <span className="h-1 w-1 rounded-full bg-slate-500" />
                <span>{featured.author}</span>
              </div>
            </div>
          </Link>

          <div className="space-y-5">
            {highlights.map((article, index) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group block overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900/90 p-6 transition hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-3xl bg-slate-800">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-cyan-300">
                      {getCategory(index + 1)}
                    </span>
                    <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-100">
                      {article.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400 line-clamp-3">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
