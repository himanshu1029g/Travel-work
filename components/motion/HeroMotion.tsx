"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, gsap, useGSAP } from "./gsap";

/**
 * Hero entrance + ambient motion (GSAP). Wraps server-rendered hero markup and animates
 * elements tagged with `data-hero="…"`, the split headline words (`.hero-word`) and the
 * illustration parts (`[data-hero-taxi]`, `[data-hero-sun]`, …).
 * Everything is transform/opacity only and is skipped under prefers-reduced-motion.
 */
export function HeroMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope);

        // 1. Entrance timeline
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(q('[data-hero="eyebrow"]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 })
          .fromTo(
            q(".hero-word"),
            // y: 0 on both ends: GSAP reads the CSS pre-hide (translateY(110%)) as pixels and would keep it
            { yPercent: 110, y: 0, rotate: 4 },
            { yPercent: 0, y: 0, rotate: 0, duration: 0.8, stagger: 0.055, ease: "power4.out" },
            "-=0.25",
          )
          .fromTo(
            q('[data-hero="underline"]'),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: "power2.inOut", transformOrigin: "left center" },
            "-=0.35",
          )
          .fromTo(q('[data-hero="fade"]'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, "-=0.55")
          .fromTo(
            q('[data-hero="chip"]'),
            { opacity: 0, y: 10, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.06, ease: "back.out(1.8)" },
            "-=0.3",
          )
          .fromTo(
            q('[data-hero="art"]'),
            { opacity: 0, y: 30, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.9 },
            0.15,
          )
          .fromTo(
            q("[data-hero-milestone]"),
            { opacity: 0, y: -40, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(2)", transformOrigin: "50% 100%" },
            0.55,
          )
          .fromTo(
            q('[data-hero="badge"]'),
            { opacity: 0, x: -40, rotate: -8 },
            { opacity: 1, x: 0, rotate: 0, duration: 0.7, ease: "back.out(1.6)" },
            0.75,
          )
          .fromTo(
            q("[data-hero-mark]"),
            { rotate: -200, scale: 0.6 },
            { rotate: 0, scale: 1, duration: 0.9, ease: "power3.out" },
            0.8,
          );

        // 2. Ambient loops
        // Taxi drives off towards the horizon, again and again (perspective: shrink while rising)
        const taxi = q("[data-hero-taxi]");
        gsap
          .timeline({ repeat: -1, delay: 0.6 })
          .set(taxi, { y: 150, scale: 1.9, opacity: 0, transformOrigin: "50% 100%" })
          .to(taxi, { opacity: 1, duration: 0.6, ease: "none" }, 0)
          .to(taxi, { y: -26, scale: 0.25, duration: 7, ease: "power1.inOut" }, 0)
          .to(taxi, { opacity: 0, duration: 1.2, ease: "none" }, 5.8);

        // Speed lines streak past the cab
        gsap.utils.toArray<SVGElement>(q("[data-hero-speed] line")).forEach((line, i) => {
          gsap.fromTo(
            line,
            { opacity: 0, y: 0 },
            {
              keyframes: [
                { opacity: 0.9, y: 6, duration: 0.25, ease: "none" },
                { opacity: 0, y: 22, duration: 0.55, ease: "power1.in" },
              ],
              repeat: -1,
              repeatDelay: 0.7 + i * 0.15,
              delay: 1 + i * 0.22,
            },
          );
        });

        gsap.to(q("[data-hero-sun]"), {
          scale: 1.08,
          opacity: 0.85,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          transformOrigin: "50% 50%",
        });
        gsap.to(q("[data-hero-birds]"), { x: 28, y: -10, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });

        // Logo badge: the speed-S mark floats gently
        gsap.to(q('[data-hero="badge"]'), { y: -6, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.6 });

        // 3. Scroll parallax: the art drifts slower than the copy
        gsap.to(q('[data-hero="art-parallax"]'), {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 0.5 },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
