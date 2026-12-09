import type { SalesDoc } from "../../lib/sales";

// Product brochure / technical-data pages (Product.datasheets), each on its own A4 page after the quotation.
export const datasheetUrls = (d: SalesDoc) =>
  [...new Set(d.items.flatMap((i) => (i.product && typeof i.product === "object" ? i.product.datasheets ?? [] : [])))];

export default function DatasheetPages({ d, header }: { d: SalesDoc; header?: React.ReactNode }) {
  const urls = datasheetUrls(d);
  if (!urls.length) return null;
  return (
    <>
      {urls.map((src) => (
        <section key={src} className="mx-auto mt-6 flex min-h-[297mm] w-[210mm] flex-col bg-white shadow-md print:mt-0 print:break-before-page print:shadow-none">
          {header}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="Datasheet" className="mx-auto block max-h-[260mm] w-full flex-1 object-contain p-[8mm]" />
        </section>
      ))}
    </>
  );
}
