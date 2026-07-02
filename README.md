# Blog App

A polished editorial blog built with **Next.js 16**, **Tailwind CSS v4**, and **React Query**. The site uses **server-side rendering** for the homepage and dynamic routes for individual posts, with a modern visual design and searchable article grid.

---

## Tech Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router)
- **Language** — TypeScript
- **Styling** — [Tailwind CSS v4](https://tailwindcss.com/)
- **Data** — Custom MockAPI endpoint via internal API proxy
- **Fetching** — [React Query](https://tanstack.com/query/latest)
- **Rendering** — Server-Side Rendering (SSR) + dynamic routes

---

## Features

- SSR homepage with featured editorial hero and article grid
- Dynamic post pages under `/blog/[id]`
- Search and category filtering performed client-side
- React Query for fetching and caching article data
- Tailwind-based responsive layout with editorial spacing and typography
- Accessibility considerations for controls and semantic elements
- Internal API route `/api/articles` proxying the mock API

---

## Project Structure

```
blog-app-next/
├── app/
│   ├── api/
│   │   └── articles/route.ts   # Internal API route proxy
│   ├── blog/
│   │   └── [id]/page.tsx      # Dynamic blog post page
│   ├── globals.css            # Tailwind and global styles
│   ├── layout.tsx             # App layout, metadata, and QueryProvider
│   └── page.tsx               # SSR homepage
├── components/
│   ├── BlogCard.tsx           # Article preview card
│   ├── BlogSection.tsx        # Client-side search + filter grid
│   ├── Footer.tsx             # Editorial site footer
│   ├── HeroSection.tsx        # Featured hero layout
│   ├── Navbar.tsx             # Top navigation
│   └── QueryProvider.tsx      # React Query provider wrapper
├── lib/
│   ├── api.ts                 # Server-side mock API fetch helpers
│   ├── types.ts               # Article TypeScript types
│   └── utils.ts               # Category and date helpers
├── next.config.ts             # Remote image configuration
└── README.md
```

---

## Internal API

- `GET /api/articles` — proxies requests to the external MockAPI endpoint

This allows the client-side React Query hook to fetch articles from the server-managed route.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Pages

| Route       | Description                                         |
|-------------|-----------------------------------------------------|
| `/`         | Homepage with featured post, highlights, and filterable grid |
| `/blog/:id` | Individual blog post page with related stories     |

---

## Notes

- The app preserves SSR for the homepage while enabling client-side filtering.
- The design has been restyled into a dark editorial theme to look distinct from the original sample.

---

## License

MIT
