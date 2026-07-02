import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/types';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

interface BlogCardProps {
  article: Article;
  category: string;
}

export default function BlogCard({ article, category }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group block overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900/95 transition hover:-translate-y-1 hover:border-cyan-400/30"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-slate-950/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-cyan-300 shadow-lg shadow-slate-950/50">
          {category}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <h3 className="text-lg font-semibold leading-tight text-slate-100">
          {article.title}
        </h3>
        <p className="text-sm leading-6 text-slate-400 line-clamp-3">
          {article.description}
        </p>
        <div className="flex items-center gap-3 pt-4 border-t border-slate-800 text-sm text-slate-400">
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-slate-800">
            <Image src={article.avatar} alt={article.author} fill className="object-cover" unoptimized />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-slate-100">{article.author}</p>
            <p>{formatDate(article.createdAt)}</p>
          </div>
          <span className="text-cyan-300">→</span>
        </div>
      </div>
    </Link>
  );
}
