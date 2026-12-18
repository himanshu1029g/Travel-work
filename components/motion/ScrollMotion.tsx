"use client";

import { usePathname } from "next/navigation";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "./gsap";

/**
 * Site-wide scroll motion, mounted once in the root layout so every page stays a
 * server component. Re-runs on each route change and reverts everything on cleanup.
 *
 * Hooks (plain attributes/classes in server markup):
 * - `.reveal`           fades + rises into view; items entering together are staggered.
 * - `[data-parallax]`   drifts vertically while its section scrolls (value = yPercent, e.g. "-12").
 * - `[data-lane-scrub]` lane-dash strips whose dashes roll as you scroll (`="y"` for vertical strips).
 *
 * On first load `.reveal` is pre-hidden by CSS while `html.motion-ok` is set (inline script in the
 * root layout) and the user allows motion, so there is no flash; no-JS users see everything.
 * After the first run the class is removed and GSAP hides elements itself in a layout effect.
 */
export function ScrollMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = document.documentElement;
      root.classList.add("gsap-ready");

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Staggered reveal of headings, cards and list items
        const items = gsap.utils.toArray<HTMLElement>(".reveal");
        gsap.set(items, { opacity: 0, y: 28 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              // A fast flick brings in many items at once: cap the total wait so none stay blank
              stagger: batch.length > 5 ? { amount: 0.4 } : 0.09,
              overwrite: true,
              clearProps: "transform",
            }),
        });

        // Subtle parallax
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || -10;
          gsap.to(el, {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });

        // Lane dashes that roll with the scroll (background-position is cheap on a 6px strip)
        gsap.utils.toArray<HTMLElement>("[data-lane-scrub]").forEach((el) => {
          const prop = el.dataset.laneScrub === "y" ? "backgroundPositionY" : "backgroundPositionX";
          gsap.fromTo(
            el,
            { [prop]: "0px" },
            {
              [prop]: el.dataset.laneScrub === "y" ? "640px" : "-520px",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });

      // From here on GSAP owns the hidden state (inline styles). Dropping the CSS pre-hide means
      // content added later (e.g. after a client-side navigation) can never get stuck invisible.
      root.classList.remove("motion-ok");

      // Fonts change heights: recalc trigger positions once they are in
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
