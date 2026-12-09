import type { MetadataRoute } from "next";
import { allPages } from "./lib/site-structure";
import { SITE_URL } from "./lib/seo";
import { POSTS } from "./lib/blog";
import { serviceImages } from "./lib/service-images";
import { PRODUCT_CATEGORIES, productHref, productItemImage } from "./lib/products-data";

const abs = (href: string) => `${SITE_URL}${href === "/" ? "" : href}`;

// Image sitemap entries so project/product/service photos can rank in Google Images.
function imagesFor(href: string): string[] | undefined {
  const service = href.match(/^\/services\/([^/]+)$/)?.[1];
  if (service) return [abs(serviceImages(service).hero)];
  const post = href.match(/^\/blog\/([^/]+)$/)?.[1];
  const p = post && POSTS.find((x) => x.slug === post);
  if (p) return [abs(p.image)];
  for (const c of PRODUCT_CATEGORIES) for (const i of c.items) if (productHref(c.slug, i.slug) === href) return [abs(productItemImage(i.slug))];
  return undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  return allPages().map((p) => {
    const post = p.href.startsWith("/blog/") ? POSTS.find((x) => `/blog/${x.slug}` === p.href) : undefined;
    return {
      url: abs(p.href),
      lastModified: post?.date ? new Date(post.date) : built,
      changeFrequency: p.href.startsWith("/blog") ? "weekly" : "monthly",
      priority: p.href === "/" ? 1 : p.href.split("/").length === 2 ? 0.8 : 0.6,
      images: imagesFor(p.href),
    };
  });
}
