/**
 * INSIGHTS / ARTICLES
 *
 * No articles are published yet, so the site shows the editorial topics
 * instead. When you publish, add entries to `articles` — real titles,
 * real dates (YYYY-MM-DD) and the real author only.
 */

export const topics = [
  "Technology",
  "Artificial Intelligence",
  "Digital Transformation",
  "Marketing",
  "Branding",
  "Business Growth",
  "Automation",
] as const;

export type Topic = (typeof topics)[number];

export type Article = {
  slug: string;
  title: string;
  category: Topic;
  excerpt: string;
  date: string; // YYYY-MM-DD
  readingMinutes: number;
  author: string;
};

export const articles: Article[] = [];
