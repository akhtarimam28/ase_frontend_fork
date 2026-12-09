// llms.txt: plain-Markdown site summary for AI answer engines (ChatGPT, Perplexity, Claude, Copilot).

import { allPages, CONTACT_INFO, SERVICES } from "../lib/site-structure";
import { DISTRICTS, districtHref } from "../lib/locations-data";
import { SITE_URL } from "../lib/seo";

export function GET() {
  const url = (href: string) => `${SITE_URL}${href === "/" ? "" : href}`;
  const body = [
    "# Astral Solar and Engineering",
    "",
    `> Solar EPC company headquartered in Ranchi, Jharkhand, India. Designs, installs and maintains residential, commercial, industrial and agricultural solar systems across all 24 districts of Jharkhand, including PM Surya Ghar subsidy and net-metering paperwork.`,
    "",
    `- Phone: ${CONTACT_INFO.phone}`,
    `- Email: ${CONTACT_INFO.email}`,
    `- Address: ${CONTACT_INFO.fullAddress}`,
    `- Hours: ${CONTACT_INFO.hours}`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.label}](${url(`/services/${s.slug}`)}): ${s.short}`),
    "",
    "## Service areas (Jharkhand districts)",
    ...DISTRICTS.map((d) => `- [${d.label}](${url(districtHref(d.slug))})`),
    "",
    "## All pages",
    ...allPages().map((p) => `- [${p.label}](${url(p.href)})`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
