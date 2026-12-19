"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { FilmPoster, FilmScrims, PORTRAIT, prefersLightPage } from "./filmParts";

/**
 * Hero film that plays by itself in a loop: the alternative to ScrollFilm, chosen with
 * `heroVideoAutoplay` in /content/site.json. The server sends the poster image only; the right
 * video (portrait for phones, 16:9 otherwise) is added once we know the visitor allows motion
 * and is not saving data.
 */
export function HeroVideo({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const portrait = window.matchMedia(PORTRAIT);
    const pick = () =>
      setSrc(motion.matches && !prefersLightPage() ? `/videos/hero-${portrait.matches ? "sm" : "lg"}.mp4` : null);
    pick();
    motion.addEventListener("change", pick);
    portrait.addEventListener("change", pick);
    return () => {
      motion.removeEventListener("change", pick);
      portrait.removeEventListener("change", pick);
    };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    el.muted = true; // browsers only allow autoplay when muted; React does not always set the attribute
    el.play().catch(() => {}); // blocked (e.g. low power mode): the poster and the play button stay
  }, [src]);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <section aria-labelledby="hero-title" className="on-dark relative flex min-h-[max(38rem,100svh)] overflow-hidden bg-asphalt text-paper">
      <FilmPoster frame={17} />
      {src && (
        <video
          key={src}
          ref={video}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover object-[68%_50%] landscape:object-center [@media(max-aspect-ratio:2/3)]:object-center"
        />
      )}
      <FilmScrims />

      {/* bottom padding = the booking card's overlap (3-4rem) plus a gap, so it never covers the chips */}
      <div className="relative mx-auto flex w-full max-w-7xl items-center px-4 pb-[4.5rem] pt-6 sm:px-6 sm:pb-28 sm:pt-12 lg:px-8">
        <div className="max-w-2xl">{children}</div>
      </div>

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-paper/30 bg-asphalt/60 text-paper transition-colors duration-200 hover:border-sarson hover:text-sarson sm:right-6 lg:top-6"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
