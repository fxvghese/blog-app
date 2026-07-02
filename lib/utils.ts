const ARTICLE_CATEGORIES = ['Editorial', 'Culture', 'Lifestyle', 'Design', 'Technology', 'Travel'];

export function getCategory(index: number): string {
  return ARTICLE_CATEGORIES[index % ARTICLE_CATEGORIES.length];
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export { ARTICLE_CATEGORIES };
