"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "./gsap";

const FRAME_COUNT = 103;
/** Canvas backing-store cap: the frames are 1280px wide, so a bigger canvas only costs fill-rate. */
const MAX_CANVAS_W = 1440;
const framePath = (set: "lg" | "sm", i: number) => `/images/hero-film/${set}/f${String(i + 1).padStart(3, "0")}.webp`;

type Chapter = { kicker: string; title: string; body: string };

/**
 * Scroll-driven hero film. A tall section pins a full-screen canvas; scroll progress picks the
 * frame (the taxi drives out of town into the mustard fields as you scroll, and reverses when you
 * scroll back). Chapter 1 is the server-rendered hero copy passed as children; later chapters
 * fade in over the film. Reduced-motion users get the poster image and the first chapter only.
 */
export function ScrollFilm({ children, chapters }: { children: ReactNode; chapters: Chapter[] }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = canvas.current;
        const ctx = el?.getContext("2d");
        if (!el || !ctx) return;

        const set = window.innerWidth < 768 ? "sm" : "lg";
        const frames: HTMLImageElement[] = [];
        let current = 0;
        let drawn = -1;
        let queued = false;
        ctx.imageSmoothingQuality = "medium";

        const draw = (index: number) => {
          // nearest already-loaded frame, so fast scrolling never shows a blank canvas
          let i = index;
          while (i > 0 && !frames[i]?.complete) i--;
          const img = frames[i];
          if (!img?.complete || !img.naturalWidth || i === drawn) return;
          drawn = i;
          const { width: cw, height: ch } = el;
          const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
          const w = img.naturalWidth * scale;
          const h = img.naturalHeight * scale;
          // keep the taxi (lower-right of the frame) in view on narrow screens
          const x = (cw - w) * (cw < ch ? 0.62 : 0.5);
          ctx.drawImage(img, x, (ch - h) / 2, w, h);
        };

        // one draw per animation frame at most, however often ScrollTrigger reports
        const requestDraw = () => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            draw(current);
          });
        };

        const resize = () => {
          // CSS size × DPR, capped: the frames are 1280px wide, so more pixels only cost fill-rate
          const scale = Math.min(window.devicePixelRatio || 1, MAX_CANVAS_W / el.clientWidth, 1.5);
          el.width = Math.round(el.clientWidth * scale);
          el.height = Math.round(el.clientHeight * scale);
          drawn = -1;
          draw(current);
        };

        // first frame right away, the rest in order (the browser queues them); decode() keeps
        // the JPEG/WebP decoding off the scroll path, so scrubbing only blits pixels
        for (let i = 0; i < FRAME_COUNT; i++) {
          const img = new Image();
          img.decoding = "async";
          img.src = framePath(set, i);
          img.decode().then(() => {
            if (i <= current) requestDraw();
          }, () => {});
          frames.push(img);
        }
        resize();
        window.addEventListener("resize", resize);

        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            onUpdate: (self) => {
              const next = Math.min(FRAME_COUNT - 1, Math.round(self.progress * (FRAME_COUNT - 1)));
              if (next !== current) {
                current = next;
                requestDraw();
              }
            },
          },
        });

        // timeline length = 1 so positions read as scroll progress
        tl.to(q("[data-film-progress]"), { scaleX: 1, duration: 1 }, 0)
          .to(q('[data-film-chapter="0"]'), { opacity: 0, y: -60, duration: 0.14 }, 0.16)
          .to(q("[data-film-hint]"), { opacity: 0, duration: 0.06 }, 0.04);

        const rest = q("[data-film-chapter]:not([data-film-chapter='0'])");
        const span = 0.8 / Math.max(rest.length, 1);
        rest.forEach((chapter, i) => {
          const start = 0.3 + i * span;
          tl.fromTo(chapter, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.1 }, start);
          if (i < rest.length - 1) tl.to(chapter, { opacity: 0, y: -60, duration: 0.1 }, start + span - 0.14);
        });

        ScrollTrigger.refresh();
        return () => window.removeEventListener("resize", resize);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative bg-asphalt text-paper motion-safe:h-[280vh]"
    >
      <div className="sticky top-0 h-[100svh] min-h-[38rem] overflow-hidden">
        {/* poster = first paint + reduced-motion fallback; the canvas paints over it */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-film/poster.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[62%_50%] md:object-center"
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="absolute inset-0 size-full [contain:strict] motion-reduce:hidden"
        />

        {/* scrims keep the copy readable over a bright, sunny film */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(23_25_30/0.88)_0%,rgb(23_25_30/0.62)_38%,rgb(23_25_30/0.05)_72%)] max-md:bg-[linear-gradient(180deg,rgb(23_25_30/0.85)_0%,rgb(23_25_30/0.55)_55%,rgb(23_25_30/0.15)_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-asphalt/70 to-transparent" />

        <div className="relative mx-auto flex h-full w-full max-w-7xl items-center px-4 pt-16 sm:px-6 lg:px-8">
          <div data-film-chapter="0" className="max-w-2xl">
            {children}
          </div>

          {chapters.map((c, i) => (
            <div
              key={c.title}
              data-film-chapter={i + 1}
              aria-hidden="true"
              className="pointer-events-none absolute max-w-xl px-4 opacity-0 motion-reduce:hidden sm:px-0"
            >
              <p className="signage text-sm font-bold tracking-[0.2em] text-sarson">
                {String(i + 2).padStart(2, "0")} — {c.kicker}
              </p>
              <p className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-6xl">{c.title}</p>
              <p className="mt-5 max-w-lg text-lg text-paper/85 sm:text-xl">{c.body}</p>
            </div>
          ))}
        </div>

        {/* scroll hint + road-style progress line */}
        <p
          data-film-hint
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold text-paper/80 motion-safe:flex"
        >
          <span className="block h-8 w-5 rounded-full border-2 border-paper/60 p-1">
            <span className="block h-2 w-1 animate-bounce rounded-full bg-sarson mx-auto" />
          </span>
          Scroll to ride
        </p>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-paper/15 motion-reduce:hidden">
          <div data-film-progress className="h-full origin-left scale-x-0 bg-sarson" />
        </div>
      </div>
    </section>
  );
}
