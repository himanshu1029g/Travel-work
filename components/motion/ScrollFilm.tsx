"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "./gsap";

/** Every frame of the 24fps source from 2.3s on. Bump ASSET_VERSION when the files are re-encoded. */
const FRAME_COUNT = 136;
const ASSET_VERSION = 2;
/** Phones get their own portrait crop (it follows the taxi); everything wider gets the 16:9 frames. */
const PORTRAIT = "(max-aspect-ratio: 2/3)";

type FrameSet = {
  dir: "lg" | "sm";
  /** Longest canvas side in device pixels: a bit above the frame size, beyond that it only costs fill-rate. */
  maxSide: number;
  /** Horizontal crop anchor (0 left, 1 right) when the canvas is taller than it is wide. */
  anchorX: number;
};
const LANDSCAPE_SET: FrameSet = { dir: "lg", maxSide: 1920, anchorX: 0.68 }; // 1600x900
const PORTRAIT_SET: FrameSet = { dir: "sm", maxSide: 1600, anchorX: 0.5 }; // 648x1080

const framePath = (dir: FrameSet["dir"], i: number) =>
  `/images/hero-film/${dir}/f${String(i + 1).padStart(3, "0")}.webp?v=${ASSET_VERSION}`;

/** Parallel downloads / decodes, and how many decoded frames to hold (about 6 MB each at 1600x900). */
const MAX_FETCHES = 6;
const MAX_DECODES = 3;
const DECODED_FRAMES = 14;
/** Time constant (s) of the glide from the shown frame to the scrolled-to frame. */
const GLIDE = 0.11;

/** Download order: frame 1, then every 8th frame so the whole film can be scrubbed early. */
const COARSE_PASS = Array.from({ length: FRAME_COUNT }, (_, i) => i).filter((i) => i % 8 === 0 || i === FRAME_COUNT - 1);

/** True when the visitor asked for less data, or is on a 2G-class connection: the poster is enough. */
function prefersLightPage() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  return Boolean(connection?.saveData || connection?.effectiveType?.endsWith("2g"));
}

/**
 * Plays the frame sequence on a canvas. Compressed frames stay in memory as blobs (a few MB in
 * total); only a small window around the playhead is decoded, off the main thread, so drawing is a
 * plain blit. `seek` sets the goal and a gsap.ticker loop glides there, then stops.
 */
function createFilmPlayer(el: HTMLCanvasElement, ctx: CanvasRenderingContext2D, set: FrameSet) {
  const abort = new AbortController();
  const blobs: (Blob | undefined)[] = [];
  const requested = new Set<number>();
  const decoding = new Set<number>();
  const bitmaps = new Map<number, ImageBitmap>();
  const coarse = [...COARSE_PASS];
  let fetches = 0;
  let target = 0;
  let shown = 0;
  let direction = 1;
  let drawn = -1;
  let running = false;
  let destroyed = false;

  /** Distance from the playhead; frames behind the direction of travel count as further away. */
  const cost = (i: number) => {
    const ahead = (i - shown) * direction;
    return ahead >= -0.5 ? Math.abs(ahead) : -ahead * 2.5;
  };

  const paint = () => {
    // nearest decoded frame in either direction, so fast scrolling never shows a blank canvas
    let best = -1;
    for (const i of bitmaps.keys()) {
      if (best < 0 || Math.abs(i - shown) < Math.abs(best - shown)) best = i;
    }
    const img = bitmaps.get(best);
    if (!img || best === drawn) return;
    drawn = best;
    const { width: cw, height: ch } = el;
    const scale = Math.max(cw / img.width, ch / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.drawImage(img, (cw - w) * (cw < ch ? set.anchorX : 0.5), (ch - h) / 2, w, h);
  };

  const decodeAround = () => {
    if (destroyed) return;
    // parked on the last frame = the reader has moved on to the page below, so free the memory
    const keep = !running && target === FRAME_COUNT - 1 ? 1 : DECODED_FRAMES;
    const wanted = [...blobs.keys()]
      .filter((i) => blobs[i])
      .sort((a, b) => cost(a) - cost(b))
      .slice(0, keep);
    for (const [i, bitmap] of bitmaps) {
      if (i === drawn || wanted.includes(i)) continue;
      bitmap.close();
      bitmaps.delete(i);
    }
    for (const i of wanted) {
      if (decoding.size >= MAX_DECODES) break;
      const blob = blobs[i];
      if (!blob || bitmaps.has(i) || decoding.has(i)) continue;
      decoding.add(i);
      createImageBitmap(blob)
        .then(
          (bitmap) => {
            if (destroyed) bitmap.close();
            else bitmaps.set(i, bitmap);
          },
          () => {
            blobs[i] = undefined; // undecodable: neighbours stand in for it
          },
        )
        .finally(() => {
          decoding.delete(i);
          if (destroyed) return;
          if (!running) paint();
          decodeAround();
        });
    }
  };

  const nextToFetch = () => {
    const early = coarse.shift();
    if (early !== undefined) return early;
    let best = -1;
    for (let i = 0; i < FRAME_COUNT; i++) {
      if (!requested.has(i) && (best < 0 || cost(i) < cost(best))) best = i;
    }
    return best;
  };

  const load = () => {
    while (!destroyed && fetches < MAX_FETCHES) {
      const i = nextToFetch();
      if (i < 0) return;
      requested.add(i);
      fetches++;
      fetch(framePath(set.dir, i), { signal: abort.signal, priority: i === 0 ? "auto" : "low" })
        .then((res) => (res.ok ? res.blob() : undefined))
        .then(
          (blob) => {
            blobs[i] = blob;
          },
          () => {}, // aborted or offline: the nearest loaded frame stands in
        )
        .finally(() => {
          fetches--;
          if (destroyed) return;
          decodeAround();
          load();
        });
    }
  };

  const tick = (_time: number, deltaMs: number) => {
    const gap = target - shown;
    if (Math.abs(gap) < 0.05) {
      shown = target;
      running = false;
      gsap.ticker.remove(tick);
    } else {
      shown += gap * (1 - Math.exp(-Math.min(deltaMs, 50) / 1000 / GLIDE));
    }
    paint();
    decodeAround();
  };

  const resize = () => {
    const { clientWidth, clientHeight } = el;
    if (!clientWidth || !clientHeight) return;
    const scale = Math.min(window.devicePixelRatio || 1, set.maxSide / Math.max(clientWidth, clientHeight));
    const width = Math.round(clientWidth * scale);
    const height = Math.round(clientHeight * scale);
    if (width === el.width && height === el.height && drawn >= 0) return;
    // setting the size clears the canvas and resets the context, smoothing quality included
    el.width = width;
    el.height = height;
    ctx.imageSmoothingQuality = "high";
    drawn = -1;
    paint();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(el);
  resize();
  load();

  return {
    /** Glide to a scroll progress of 0..1 (or jump there, for a page restored mid-film). */
    seek(progress: number, jump = false) {
      const next = gsap.utils.clamp(0, 1, progress) * (FRAME_COUNT - 1);
      if (next === (jump ? shown : target)) return;
      direction = next >= shown ? 1 : -1;
      target = next;
      if (jump) shown = next;
      if (running) return;
      running = true;
      gsap.ticker.add(tick);
    },
    destroy() {
      destroyed = true;
      abort.abort();
      observer.disconnect();
      gsap.ticker.remove(tick);
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      blobs.length = 0;
      // back to a transparent canvas so the poster shows
      el.width = 0;
    },
  };
}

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
      // re-runs when the phone is rotated, so each orientation gets the frames cropped for it
      mm.add({ motion: MOTION_OK, portrait: PORTRAIT }, (context) => {
        const { motion, portrait } = context.conditions as { motion: boolean; portrait: boolean };
        if (!motion) return;

        const el = canvas.current;
        const ctx = el?.getContext("2d");
        const player =
          el && ctx && "createImageBitmap" in window && !prefersLightPage()
            ? createFilmPlayer(el, ctx, portrait ? PORTRAIT_SET : LANDSCAPE_SET)
            : null;

        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
            onUpdate: (self) => player?.seek(self.progress),
          },
        });

        // timeline length = 1 so positions read as scroll progress;
        // nothing below may end after 1, or every position would shift
        tl.to(q("[data-film-progress]"), { scaleX: 1, duration: 1 }, 0)
          .to(q('[data-film-chapter="0"]'), { opacity: 0, y: -60, duration: 0.14 }, 0.16)
          .to(q("[data-film-hint]"), { opacity: 0, duration: 0.06 }, 0.04);

        const rest = q("[data-film-chapter]:not([data-film-chapter='0'])");
        // first chapter enters at 0.3, last one at 0.7, whatever their number
        const span = rest.length > 1 ? 0.4 / (rest.length - 1) : 0.4;
        const fade = Math.min(0.1, span / 4);
        rest.forEach((chapter, i) => {
          const start = 0.3 + i * span;
          tl.fromTo(chapter, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: fade }, start);
          if (i < rest.length - 1) tl.to(chapter, { opacity: 0, y: -60, duration: fade }, start + span * 0.65);
        });

        ScrollTrigger.refresh();
        // page restored or rotated mid-film: start on the right frame instead of racing to it
        player?.seek(tl.scrollTrigger?.progress ?? 0, true);
        return () => player?.destroy();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative bg-asphalt text-paper motion-safe:h-[280vh] max-md:motion-safe:h-[230vh]"
    >
      <div className="sticky top-0 h-[100svh] min-h-[38rem] overflow-hidden">
        {/* poster = first paint + reduced-motion fallback; the canvas paints over it */}
        <picture>
          <source media={PORTRAIT} srcSet={`/images/hero-film/poster-sm.webp?v=${ASSET_VERSION}`} />
          <img
            src={`/images/hero-film/poster.webp?v=${ASSET_VERSION}`}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[68%_50%] landscape:object-center [@media(max-aspect-ratio:2/3)]:object-center"
          />
        </picture>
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
              className="pointer-events-none absolute max-w-xl px-4 opacity-0 motion-reduce:hidden sm:px-0 [@media(max-height:480px)]:top-20"
            >
              <p className="signage text-sm font-bold tracking-[0.2em] text-sarson">
                {String(i + 2).padStart(2, "0")} — {c.kicker}
              </p>
              <p className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-6xl [@media(max-height:480px)]:mt-1.5 [@media(max-height:480px)]:text-3xl">{c.title}</p>
              <p className="mt-5 max-w-lg text-lg text-paper/85 sm:text-xl [@media(max-height:480px)]:mt-2 [@media(max-height:480px)]:text-base">{c.body}</p>
            </div>
          ))}
        </div>

        {/* scroll hint + road-style progress line */}
        <p
          data-film-hint
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold text-paper/80 md:motion-safe:flex"
        >
          <span className="block h-8 w-5 rounded-full border-2 border-paper/60 p-1">
            <span className="block h-2 w-1 animate-bounce rounded-full bg-sarson mx-auto" />
          </span>
          Scroll to ride
        </p>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-paper/15 motion-reduce:hidden max-md:bottom-16">
          <div data-film-progress className="h-full origin-left scale-x-0 bg-sarson" />
        </div>
      </div>
    </section>
  );
}
