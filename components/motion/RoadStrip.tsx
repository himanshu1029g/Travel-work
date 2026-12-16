"use client";

import Image from "next/image";
import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "./gsap";

/**
 * A strip of highway between sections: the centre-line dashes roll and the brand's
 * speed-"S" mark rolls along the road as you scroll (scrubbed, transform only).
 * Purely decorative; static road under reduced motion.
 */
export function RoadStrip({ label }: { label?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
        tl.fromTo(q("[data-road-dashes]"), { xPercent: 0 }, { xPercent: -50 }, 0)
          .fromTo(q("[data-road-car]"), { x: "-10vw" }, { x: "82vw" }, 0)
          .fromTo(q("[data-road-wheel]"), { rotate: 0 }, { rotate: 720 }, 0)
          .fromTo(q("[data-road-trail]"), { scaleX: 0.2, opacity: 0.2 }, { scaleX: 1, opacity: 0.9 }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="relative overflow-hidden bg-asphalt py-6">
      {/* road edges */}
      <div className="absolute inset-x-0 top-2 h-px bg-paper/25" />
      <div className="absolute inset-x-0 bottom-2 h-px bg-paper/25" />
      {/* centre line: a double-width strip that slides half its width (seamless) */}
      <div className="absolute inset-y-0 left-0 flex w-[200%] items-center">
        <div data-road-dashes className="lane-dashes h-1.5 w-full opacity-90" />
      </div>
      {/* the mark "driving" the road */}
      <div data-road-car className="relative flex w-max items-center pl-4 will-change-transform">
        <span data-road-trail className="mr-1 flex origin-right flex-col gap-1.5">
          <span className="block h-1 w-14 rounded-full bg-sarson/70" />
          <span className="ml-4 block h-1 w-10 rounded-full bg-sarson/50" />
          <span className="ml-1 block h-1 w-16 rounded-full bg-sarson/60" />
        </span>
        <span data-road-wheel className="block size-12 rounded-full shadow-[0_6px_18px_-6px_rgb(244_180_0/0.6)]">
          <Image src="/images/logo/sakshi-mark.svg" alt="" width={48} height={48} className="size-12" />
        </span>
        {label && (
          <span className="signage ml-3 whitespace-nowrap rounded-md bg-sign px-2.5 py-1 text-sm font-bold text-paper">{label}</span>
        )}
      </div>
    </div>
  );
}
