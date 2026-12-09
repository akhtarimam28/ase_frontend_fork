// Shared metadata builder: canonical, Open Graph, Twitter and robots for every public page.

import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.solarastral.com";
export const SITE_NAME = "Astral Solar & Engineering";
const DEFAULT_IMAGE = "/logo/rectangle.jpg";

type Input = { title: string; description: string; path: string; image?: string; type?: "website" | "article"; noindex?: boolean };

export function buildMetadata({ title, description, path, image = DEFAULT_IMAGE, type = "website", noindex }: Input): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: SITE_NAME, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
