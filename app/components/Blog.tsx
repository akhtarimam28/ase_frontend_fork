import Image from "next/image";
import Link from "next/link";
import { POSTS } from "../lib/blog";

export default function Blog() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <h2 className="max-w-md font-display text-3xl font-medium leading-tight text-foreground sm:text-[2.6rem]">
            Latest insights on solar energy
          </h2>
          <Link href="/blog" className="shrink-0 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">
            View All Blog
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image src={post.image} alt={post.title} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="font-medium text-brand-red">{post.category}</span>
                <span className="text-black/20">|</span>
                <span className="text-muted">{post.read} min read</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-foreground group-hover:text-brand-red">{post.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
