// Article helpers shared by the articles pages, header, footer and llms.txt.
import { getCollection } from "astro:content";

export const ARTICLES_HREF = "/articles/";
export const articleHref = (a) => `${ARTICLES_HREF}${a.id}/`;
export const isoDate = (d) => d.toISOString().slice(0, 10);

// Published articles, newest first. Drafts show only in `npm run dev`.
export async function getArticles({ includeDrafts = import.meta.env.DEV } = {}) {
  const all = await getCollection("articles", (a) => includeDrafts || !a.data.draft);
  return all.sort((a, b) => b.data.date - a.data.date);
}

// Up to `count` other articles that share the most tags with this one, newest first on ties.
export function relatedArticles(article, all, count = 3) {
  const tags = new Set(article.data.tags);
  return all
    .filter((a) => a.id !== article.id)
    .map((a) => ({ a, score: a.data.tags.filter((t) => tags.has(t)).length }))
    .sort((x, y) => y.score - x.score || y.a.data.date - x.a.data.date)
    .slice(0, count)
    .map((x) => x.a);
}
