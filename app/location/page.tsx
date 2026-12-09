import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CardGrid from "../components/CardGrid";
import Contact from "../components/Contact";
import { DISTRICTS, districtHref } from "../lib/locations-data";
import { abs, districtPlace, graph, JsonLd, webPageSchema } from "../lib/schema";

const SCHEMA = graph(
  webPageSchema("/location", "Solar services in all 24 districts of Jharkhand", {
    "@type": "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: DISTRICTS.length,
      itemListElement: DISTRICTS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `Solar in ${d.label}`, url: abs(districtHref(d.slug)), item: districtPlace(d) })),
    },
  }),
);

export const metadata: Metadata = {
  title: "Solar Company Near You – All 24 Districts of Jharkhand",
  description:
    "Astral Solar installs rooftop, hybrid, off-grid and industrial solar across all 24 districts of Jharkhand — Ranchi, Jamshedpur, Dhanbad, Bokaro, Hazaribagh and more.",
  alternates: { canonical: "/location" },
};

const PIN = "M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z";

export default function LocationsPage() {
  return (
    <PageShell>
      <JsonLd data={SCHEMA} />
      <PageHero image="/stock/site-farm.webp"
        eyebrow="Locations"
        title="Solar Across Every District of Jharkhand"
        desc="Head office in Ranchi with survey, installation and service teams covering all 24 districts."
        crumbs={[{ label: "Locations", href: "/location" }]}
      />
      <CardGrid
        eyebrow="Districts"
        title="Find Solar Services in Your District"
        cards={DISTRICTS.map((d) => ({
          label: d.label,
          href: districtHref(d.slug),
          short: `${d.localities.length} areas covered · ${d.industries.slice(0, 3).join(", ")}`,
          icon: PIN,
        }))}
      />
      <Contact />
    </PageShell>
  );
}
