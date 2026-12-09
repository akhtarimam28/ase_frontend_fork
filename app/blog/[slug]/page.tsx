import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiPhoneFill, RiWhatsappFill } from "@remixicon/react";
import PageShell from "../../components/PageShell";
import PageHero from "../../components/PageHero";
import Contact from "../../components/Contact";
import { POSTS, formatDate, getPost, related, type Block, type Post } from "../../lib/blog";
import { CONTACT_INFO } from "../../lib/site-structure";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.solarastral.com";

export function generateStaticParams() {
  return POSTS.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title}`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, images: [post.image], publishedTime: post.date },
  };
}

function InlineCta({ post }: { post: Post }) {
  return (
    <div className="not-prose my-10 overflow-hidden rounded-3xl bg-[#0b0b0c] p-7 sm:p-8">
      <span className="text-sm font-medium text-[#f5d08a]">Free site survey</span>
      <p className="mt-2 font-display text-2xl font-light leading-snug text-white">Get an exact, itemised quote for your roof — with subsidy handled for you.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/get-quote" className="group inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">
          Request a free audit <span className="transition group-hover:translate-x-1">→</span>
        </Link>
        <Link href="/solar-calculator" className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white hover:text-foreground">
          Try the solar calculator
        </Link>
      </div>
      <Link href={post.service.href} className="mt-5 inline-block text-sm text-white/60 hover:text-white">
        Learn more about {post.service.label.toLowerCase()} →
      </Link>
    </div>
  );
}

function Render({ b, post }: { b: Block; post: Post }) {
  switch (b.t) {
    case "h2":
      return <h2 className="mt-12 font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">{b.text}</h2>;
    case "p":
      return <p className="mt-5 text-base leading-[1.8] text-foreground/80">{b.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {b.items.map((i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-foreground/80">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden />
              {i}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-5 space-y-3">
          {b.items.map((i, n) => (
            <li key={i} className="flex gap-4 text-base leading-relaxed text-foreground/80">
              <span className="w-6 shrink-0 text-sm text-muted">({String(n + 1).padStart(2, "0")})</span>
              <span>{i}</span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/5">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-surface text-foreground">
              <tr>{b.head.map((c, i) => <th key={i} className="px-4 py-3 font-medium">{c}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? "text-foreground" : "text-muted"}`}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return <p className="mt-6 rounded-2xl border-l-2 border-[#e0a94a] bg-surface-warm px-5 py-4 text-sm leading-relaxed text-foreground/80">{b.text}</p>;
    case "cta":
      return <InlineCta post={post} />;
  }
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = related(post);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: `${BASE}${post.image}`,
      datePublished: post.date,
      dateModified: post.date,
      author: { "@type": "Organization", "@id": `${BASE}/#business`, name: "Astral Solar and Engineering", url: BASE },
      publisher: { "@id": `${BASE}/#business` },
      isPartOf: { "@id": `${BASE}/#website` },
      inLanguage: "en-IN",
      mainEntityOfPage: `${BASE}/blog/${post.slug}`,
      keywords: post.keywords.join(", "),
    },
    ...(post.faqs?.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        image={post.image}
        eyebrow={`${post.category} · ${post.read} min read`}
        title={post.title}
        desc={`${formatDate(post.date)} · Astral Solar engineering team`}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.category, href: `/blog/${post.slug}` }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-8">
          <article className="min-w-0 max-w-3xl">
            <p className="font-display text-xl font-light leading-relaxed text-foreground sm:text-2xl">{post.excerpt}</p>
            {post.body.map((b, i) => <Render key={i} b={b} post={post} />)}
            {!post.body.some((b) => b.t === "cta") && <InlineCta post={post} />}

            {post.faqs?.length ? (
              <div className="mt-14">
                <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">Frequently asked questions</h2>
                <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
                  {post.faqs.map((f) => (
                    <details key={f.q} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-foreground">
                        {f.q}
                        <span className="text-xl text-muted transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ) : null}
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-3xl bg-[#0b0b0c] p-6 text-white">
                <span className="text-sm font-medium text-[#f5d08a]">Talk to an engineer</span>
                <p className="mt-2 font-display text-xl font-light leading-snug">Free consultation &amp; site survey in Ranchi and Jharkhand</p>
                <Link href="/get-quote" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-medium hover:bg-brand-red-dark">
                  Get free quote →
                </Link>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a href={CONTACT_INFO.tel} className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2.5 text-xs hover:bg-white hover:text-foreground">
                    <RiPhoneFill size={14} aria-hidden /> Call
                  </a>
                  <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2.5 text-xs hover:bg-white hover:text-foreground">
                    <RiWhatsappFill size={14} aria-hidden /> WhatsApp
                  </a>
                </div>
              </div>
              <Link href="/solar-calculator" className="block rounded-3xl border border-black/5 bg-surface p-6 hover:bg-surface-warm">
                <span className="text-xs text-muted">Solar calculator</span>
                <p className="mt-1 font-display text-lg font-medium text-foreground">Size your system, cost &amp; savings →</p>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((x) => (
              <Link key={x.slug} href={`/blog/${x.slug}`} className="group">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                  <Image src={x.image} alt={x.title} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="mt-4 text-xs text-brand-red">{x.category}</div>
                <h3 className="mt-1 font-display text-lg font-medium leading-snug text-foreground group-hover:text-brand-red">{x.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </PageShell>
  );
}
