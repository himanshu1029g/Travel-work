"use client";

import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";

const fmt = new Intl.NumberFormat("en-IN");

/**
 * Counts up to `value` once when scrolled into view (GSAP + ScrollTrigger).
 * Server HTML already contains the final number (SEO / no-JS). The count-up writes
 * straight to the text node (no React re-render per frame) and is skipped for reduced motion.
 */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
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
          text.nodeValue = `${fmt.format(Math.round(state.n))}${suffix}`;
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
          text.nodeValue = `${fmt.format(value)}${suffix}`;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value, suffix] },
  );

  return (
    <span ref={ref} className="tabular-nums">
      {`${fmt.format(value)}${suffix}`}
    </span>
  );
}
