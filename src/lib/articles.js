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

// Visible FAQ of an article, read from its rendered HTML: the "## FAQ" section, one "### question" per item with
// the paragraphs under it as the answer. The FAQPage structured data is built from this, so it always matches the page.
export function faqFromHtml(html = "") {
  const section = html.match(/<h2[^>]*>\s*(?:FAQ|Frequently asked questions)\s*<\/h2>([\s\S]*?)(?=<h2[\s>]|$)/i);
  if (!section) return [];
  return section[1]
    .split(/<h3[^>]*>/)
    .slice(1)
    .map((part) => {
      const [q, a = ""] = part.split(/<\/h3>/);
      return { q: htmlText(q), a: htmlText(a) };
    })
    .filter((item) => item.q && item.a);
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const htmlText = (html) =>
  html
    .replace(/<\/(p|li|h\d|ul|ol|div|tr|td|th|blockquote)>|<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (e, c) =>
      c[0] === "#" ? String.fromCodePoint(c[1].toLowerCase() === "x" ? parseInt(c.slice(2), 16) : parseInt(c.slice(1), 10)) : (ENTITIES[c] ?? e),
    )
    .replace(/\s+/g, " ")
    .trim();
