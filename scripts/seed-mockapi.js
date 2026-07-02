const endpoint = 'https://6a46ae52a268c8be2ce83f26.mockapi.io/articles';

const articles = [
  {
    createdAt: '2026-07-01T08:00:00.000Z',
    author: 'Mila Hart',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80',
    title: 'The Quiet Power of Minimal Storytelling',
    description: 'How subtle composition, intentional pacing, and thoughtful typography transform editorial experiences into memorable journeys.',
    slug: 'minimal-storytelling',
    coverImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    createdAt: '2026-06-24T10:15:00.000Z',
    author: 'Noah Wren',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80',
    title: 'Creative Rituals That Keep Design Fresh',
    description: 'A look at everyday habits that help creative teams stay inspired without burning out or losing clarity.',
    slug: 'creative-rituals',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
  },
  {
    createdAt: '2026-06-16T13:30:00.000Z',
    author: 'Amara Lee',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80',
    title: 'A Modern Approach to Editorial Rhythm',
    description: 'Explore how spacing, scale, and color choices define the cadence of modern editorial layouts.',
    slug: 'editorial-rhythm',
    coverImage: 'https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    createdAt: '2026-06-09T09:45:00.000Z',
    author: 'Lina Moore',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80',
    title: 'Design Systems for Thoughtful Storytelling',
    description: 'A practical guide for using reusable components to keep editorial work consistent, fast, and elegant.',
    slug: 'design-systems-storytelling',
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    createdAt: '2026-06-03T12:05:00.000Z',
    author: 'Ari Park',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=80&q=80',
    title: 'Responsive Text Layouts for Mobile Readers',
    description: 'An accessible approach to typography, line-height, and spacing across small screens and large displays.',
    slug: 'responsive-text-layouts',
    coverImage: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=1200&q=80',
  },
];

async function seed() {
  for (const article of articles) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error('Failed to create article', article.slug, response.status, body);
      process.exit(1);
    }

    const created = await response.json();
    console.log('Created:', created.id, created.title);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
