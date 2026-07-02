import { NextResponse } from 'next/server';

const API_URL = 'https://6a46ae52a268c8be2ce83f26.mockapi.io/articles';

export async function GET() {
  const response = await fetch(API_URL, { cache: 'no-store' });
  if (!response.ok) {
    return NextResponse.json({ error: 'Unable to fetch articles' }, { status: 502 });
  }

  const articles = await response.json();
  return NextResponse.json(articles);
}
