"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal snap carousel for the home reviews. Cards are server-rendered children;
 * this only adds prev/next buttons and a progress line. Native scroll, so swipe,
 * trackpad and keyboard all work; smooth scrolling is skipped under reduced motion.
 */
export function ReviewsCarousel({ heading, children, label }: { heading: ReactNode; children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.08, p)})`;
      const start = el.scrollLeft <= 4;
      const end = el.scrollLeft >= max - 4;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    const raf = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid size-12 place-items-center rounded-full border border-asphalt-3 text-paper transition-[background-color,color,border-color,transform] duration-200 hover:border-sarson hover:bg-sarson hover:text-asphalt active:scale-95 disabled:pointer-events-none disabled:opacity-35";

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="hidden items-center gap-3 sm:flex">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edges.start} aria-label="Previous reviews">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edges.end} aria-label="Next reviews">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        aria-label={label}
        tabIndex={0}
        className="-mx-4 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 pt-1 [scrollbar-width:none] sm:-mx-6 sm:mt-8 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      <div aria-hidden="true" className="mt-4 h-1 sm:mt-6 overflow-hidden rounded-full bg-asphalt-2">
        <span ref={bar} style={{ transform: "scaleX(0.08)" }}
          className="block h-full origin-left rounded-full bg-sarson transition-transform duration-150"
        />
      </div>
    </>
  );
}
