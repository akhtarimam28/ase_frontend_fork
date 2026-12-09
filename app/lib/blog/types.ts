export type Block =
  | { t: "h2"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "callout"; text: string }
  | { t: "cta" };

export type Category =
  | "Subsidy & Policy"
  | "Cost & Savings"
  | "Systems & Tech"
  | "Business Solar"
  | "Agriculture & More"
  | "Buying & Maintenance";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO
  read: number; // minutes
  image: string;
  keywords: string[];
  /** Service page the post funnels to. */
  service: { label: string; href: string };
  body: Block[];
  faqs?: { q: string; a: string }[];
};

// Small helpers keep the post files readable.
export const h = (text: string): Block => ({ t: "h2", text });
export const p = (text: string): Block => ({ t: "p", text });
export const ul = (...items: string[]): Block => ({ t: "ul", items });
export const ol = (...items: string[]): Block => ({ t: "ol", items });
export const note = (text: string): Block => ({ t: "callout", text });
export const table = (head: string[], ...rows: string[][]): Block => ({ t: "table", head, rows });
export const cta: Block = { t: "cta" };
