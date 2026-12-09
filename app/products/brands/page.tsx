import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import PageHero from "../../components/PageHero";
import BrandLogoGrid from "../_components/BrandLogoGrid";
import Contact from "../../components/Contact";
import { BRANDS } from "../../lib/products-data";

export const metadata: Metadata = {
  title: "Solar Brands We Carry – Adani, Tata, Waaree, UTL & More",
  description: "Genuine solar panels, inverters and batteries from Adani, Tata, Waaree, UTL, Eastman, Vikram Solar, Polycab, Microtek, Deye, Growatt, Ksolare and RenewSys.",
  alternates: { canonical: "/products/brands" },
};

export default function BrandsPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-cells-2.webp"
        eyebrow="Brands"
        title="Brands we carry"
        desc="Genuine products from India's leading solar manufacturers, supplied and installed by Astral Solar."
        crumbs={[{ label: "Products", href: "/products" }, { label: "Brands", href: "/products/brands" }]}
      />
      <BrandLogoGrid brands={BRANDS} />
      <Contact />
    </PageShell>
  );
}
