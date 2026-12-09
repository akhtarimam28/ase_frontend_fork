"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Drives the Our Work marquee rows with requestAnimationFrame.
 * Each `.work-track` holds its photos twice and carries `data-base` (+1 = moves right, -1 = moves left).
 * Scrolling up eases the direction to the opposite way (no CSS jump); scroll speed adds a short boost.
 */
export default function ScrollReverse({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tracks = [...root.querySelectorAll<HTMLElement>(".work-track")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const BASE = 40; // px per second
    const rows = tracks.map((el) => ({ el, base: Number(el.dataset.base || 1), x: 0, half: 0, speed: 1, hover: false }));
    const measure = () => rows.forEach((r) => (r.half = r.el.scrollWidth / 2));
    measure();
    rows.forEach((r) => {
      if (r.base > 0) r.x = -r.half; // rightward rows start shifted so there is always content on the left
      r.el.parentElement?.addEventListener("mouseenter", () => (r.hover = true));
      r.el.parentElement?.addEventListener("mouseleave", () => (r.hover = false));
    });

    let dir = 1; // eased, follows scroll direction
    let dirTarget = 1;
    let boost = 0;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      if (Math.abs(dy) > 1) dirTarget = dy > 0 ? 1 : -1;
      boost = Math.min(6, boost + Math.abs(dy) * 0.04);
      lastY = y;
    };

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" });
    io.observe(root);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        dir += (dirTarget - dir) * Math.min(1, dt * 5); // ~0.4 s ease through zero
        boost *= Math.exp(-dt * 2.5);
        for (const r of rows) {
          if (!r.half) continue;
          r.speed += ((r.hover ? 0 : 1) - r.speed) * Math.min(1, dt * 6);
          r.x += r.base * dir * BASE * (1 + boost) * r.speed * dt;
          if (r.x <= -r.half) r.x += r.half;
          if (r.x > 0) r.x -= r.half;
          r.el.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref} className="mt-12 space-y-4">
      {children}
    </div>
  );
}
