"use client";

import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";

const fmt = new Intl.NumberFormat("en-IN");

/**
 * Counts up to `value` once when scrolled into view (GSAP + ScrollTrigger).
 * Server HTML already contains the final number (SEO / no-JS). The count-up writes
 * straight to the text node (no React re-render per frame) and is skipped for reduced motion.
 */
export function Counter({ value, suffix = "", plain = false }: { value: number; suffix?: string; /** no thousands comma, e.g. a year */ plain?: boolean }) {
  const show = (n: number) => (plain ? String(n) : fmt.format(n));
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const state = { n: 0 };
        // Update React's own text node in place so React never loses track of it
        const text = el.firstChild;
        if (!(text instanceof Text)) return;
        const render = () => {
          text.nodeValue = `${show(Math.round(state.n))}${suffix}`;
        };
        render();
        gsap.to(state, {
          n: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: render,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        return () => {
          text.nodeValue = `${show(value)}${suffix}`;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value, suffix, plain] },
  );

  return (
    <span ref={ref} className="tabular-nums">
      {`${show(value)}${suffix}`}
    </span>
  );
}
