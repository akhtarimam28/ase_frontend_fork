import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

// Search and AI answer-engine crawlers are welcome on all public pages.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
// /admin is NOT disallowed on purpose: crawlers must fetch it to see its noindex (a blocked URL can still be listed).
const DISALLOW = ["/api"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: DISALLOW }, { userAgent: AI_BOTS, allow: "/", disallow: DISALLOW }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
