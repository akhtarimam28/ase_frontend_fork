import type { Category, Post } from "./types";
import { POSTS_1 } from "./posts-1";
import { POSTS_2 } from "./posts-2";
import { POSTS_3 } from "./posts-3";

export type { Post, Block, Category } from "./types";

const words = (x: Post) =>
  [x.title, x.excerpt, ...x.body.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : "rows" in b ? b.rows.flat() : [])), ...(x.faqs ?? []).flatMap((f) => [f.q, f.a])]
    .join(" ")
    .split(/\s+/).length;

// Read time is derived from the actual text (≈ 200 words per minute).
export const POSTS: Post[] = [...POSTS_1, ...POSTS_2, ...POSTS_3]
  .map((x) => ({ ...x, read: Math.max(2, Math.round(words(x) / 200)) }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const CATEGORIES: Category[] = [
  "Subsidy & Policy",
  "Cost & Savings",
  "Systems & Tech",
  "Business Solar",
  "Agriculture & More",
  "Buying & Maintenance",
];

export const getPost = (slug: string) => POSTS.find((x) => x.slug === slug);

export function related(post: Post, n = 3) {
  const same = POSTS.filter((x) => x.slug !== post.slug && x.category === post.category);
  const rest = POSTS.filter((x) => x.slug !== post.slug && x.category !== post.category);
  return [...same, ...rest].slice(0, n);
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
