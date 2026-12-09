import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import ScrollReverse from "./ScrollReverse";
import { type Project } from "../lib/home-data";
import { WORK_PHOTOS } from "../lib/work-photos";

function Row({ photos, reverse }: { photos: typeof WORK_PHOTOS; reverse?: boolean }) {
  // Photos are rendered twice so the -50% loop is seamless.
  const loop = [...photos, ...photos];
  return (
    <div className="work-row overflow-hidden">
      <div className="work-track flex w-max gap-4 will-change-transform" data-base={reverse ? 1 : -1}>
        {loop.map((p, i) => (
          <div
            key={i}
            aria-hidden={i >= photos.length}
            className="group relative h-[clamp(11rem,22vw,16rem)] shrink-0 overflow-hidden rounded-2xl bg-surface"
            style={{ aspectRatio: `${p.w} / ${p.h}` }}
          >
            <Image
              src={p.src}
              alt={i < photos.length ? "Solar installation by Astral Solar and Engineering" : ""}
              fill
              sizes="(min-width: 1024px) 22vw, 60vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// `projects` is accepted for compatibility with pages that pass it; the section now shows the real photo wall.
export default function CaseStudies({ title }: { projects?: Project[]; title?: string } = {}) {
  const half = Math.ceil(WORK_PHOTOS.length / 2);
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={title ?? <>Real projects.<br />Measurable impact.</>}
          aside="See how we have helped homes, businesses and industries cut energy costs and move to clean, reliable solar power."
        />
      </div>
      <ScrollReverse>
        <Row photos={WORK_PHOTOS.slice(0, half)} reverse />
        <Row photos={WORK_PHOTOS.slice(half)} />
      </ScrollReverse>
      <div className="mt-10 text-center">
        <Link href="/projects" className="rounded-lg bg-brand-red px-5 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">
          View All Projects
        </Link>
      </div>
    </section>
  );
}
