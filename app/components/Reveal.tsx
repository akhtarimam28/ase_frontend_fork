"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll reveal + header shadow. Renders nothing.
 * Tags sections, headings and grid items inside <main> with `data-reveal` and adds `.is-in`
 * once they scroll into view (grid siblings stagger). Anything already on screen is left alone,
 * so there is no flash above the fold. Skipped entirely for reduced-motion users.
 */
const SELECTOR = "main section, main h2, main [class*='grid'] > *";
const MAX = 120;

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          // Drop the stagger once revealed so hover transitions stay instant.
          if (el.style.getPropertyValue("--reveal-delay")) setTimeout(() => el.style.removeProperty("--reveal-delay"), 1200);
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    const seen = new WeakSet<Element>();
    let count = 0;
    const scan = () => {
      const vh = window.innerHeight;
      for (const el of main.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (seen.has(el) || count >= MAX) continue;
        seen.add(el);
        // Skip fixed/sticky UI, tiny elements, and anything that would nest inside an un-revealed parent.
        if (el.closest("[data-no-reveal]") || el.parentElement?.closest("[data-reveal]:not(.is-in)")) continue;
        const r = el.getBoundingClientRect();
        if (r.height < 24 || r.top < vh) continue; // already visible: leave as is
        const parent = el.parentElement;
        const isGridItem = parent && /\bgrid\b/.test(parent.className);
        if (isGridItem) {
          const i = Array.prototype.indexOf.call(parent.children, el);
          el.style.setProperty("--reveal-delay", `${Math.min(i * 60, 360)}ms`);
        }
        el.setAttribute("data-reveal", "");
        io.observe(el);
        count++;
      }
    };

    scan();
    let t: number | undefined;
    const mo = new MutationObserver(() => {
      clearTimeout(t);
      t = window.setTimeout(scan, 150);
    });
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      clearTimeout(t);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
