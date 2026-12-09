import Link from "next/link";
import { SERVICES } from "./lib/site-structure";
import { DISTRICTS, districtHref } from "./lib/locations-data";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

// Helpful 404: routes visitors and crawlers back into services and districts.
export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-20">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3">The page you are looking for has moved. Try one of these instead, or <Link href="/contact" className="underline">contact us</Link>.</p>
      <h2 className="mt-10 text-xl font-semibold">Solar services</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="underline">{s.label}</Link></li>)}
      </ul>
      <h2 className="mt-10 text-xl font-semibold">Service areas in Jharkhand</h2>
      <ul className="mt-3 grid gap-2 grid-cols-2 sm:grid-cols-4">
        {DISTRICTS.map((d) => <li key={d.slug}><Link href={districtHref(d.slug)} className="underline">{d.label}</Link></li>)}
      </ul>
    </main>
  );
}
