import type { Metadata } from 'next';
import { getArticles } from '@/lib/api';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Blog App — Home',
  description: 'Browse the latest editorials and in-depth stories with responsive SSR and Tailwind styling.',
};

export default async function HomePage() {
  const articles = await getArticles();

  if (!articles || articles.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex min-h-[70vh] items-center justify-center px-4 text-slate-400">
          No articles available at the moment.
        </main>
        <Footer />
      </>
    );
  }

  const [featured, ...rest] = articles;
  const highlights = rest.slice(0, 3);
  const gridArticles = rest.slice(3);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection featured={featured} highlights={highlights} />
        <BlogSection initialArticles={gridArticles} startIndex={4} />
      </main>
      <Footer />
    </>
  );
}
