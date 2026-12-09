"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, formatDate, type Post } from "../lib/blog";

function Card({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-surface">
        <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="font-medium text-brand-red">{post.category}</span>
        <span className="text-black/20">|</span>
        <span className="text-muted">{post.read} min read</span>
      </div>
      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-foreground group-hover:text-brand-red">{post.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
    </Link>
  );
}

export default function BlogIndex({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<string>("All");
  const [featured, ...rest] = posts;
  const list = cat === "All" ? rest : posts.filter((x) => x.category === cat);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Featured */}
        <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-3xl bg-[#0b0b0c] lg:grid-cols-2">
          <div className="relative min-h-[16rem] overflow-hidden lg:min-h-[24rem]">
            <Image src={featured.image} alt={featured.title} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <span className="text-sm font-medium text-[#f5d08a]">Featured · {featured.category}</span>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] font-light leading-tight text-white">{featured.title}</h2>
            <span className="mt-6 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />
            <p className="mt-6 text-sm leading-relaxed text-white/70 sm:text-base">{featured.excerpt}</p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-medium text-white">
              Read article <span className="transition group-hover:translate-x-1">→</span>
            </span>
            <span className="mt-4 text-xs text-white/50">{formatDate(featured.date)} · {featured.read} min read</span>
          </div>
        </Link>

        {/* Filter */}
        <div className="-mx-4 mt-14 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
          {["All", ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm transition ${
                c === cat ? "bg-foreground text-white" : "border border-black/10 bg-white text-muted hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => (
            <Card key={x.slug} post={x} />
          ))}
        </div>
      </div>
    </section>
  );
}
