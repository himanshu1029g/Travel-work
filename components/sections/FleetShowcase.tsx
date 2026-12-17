"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Fuel, Snowflake, Users } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { gsap, useGSAP, MOTION_OK } from "@/components/motion/gsap";

export type ShowcaseCar = {
  id: string;
  name: string;
  category: string;
  /** e.g. "4" or "12 / 16 / 20" */
  seats: string;
  luggage: string;
  ac: boolean;
  fuel?: string;
  bestFor: string;
  image: string;
  imageAlt: string;
  /** formatted, e.g. "₹12" */
  perKm: string;
  /** formatted minimum fare, or null when the car has none */
  minFare: string | null;
};

/**
 * Accessible tabs (roving tabindex, arrow keys, Home/End) that switch the car shown on a dark
 * "stage". The car slides in on change with GSAP, skipped under prefers-reduced-motion.
 */
export function FleetShowcase({ cars, initialId }: { cars: ShowcaseCar[]; initialId: string }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(cars.some((c) => c.id === initialId) ? initialId : cars[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const prevId = useRef(activeId);

  const car = cars.find((c) => c.id === activeId) ?? cars[0];
  const tabId = (id: string) => `${uid}-tab-${id}`;
  const panelId = `${uid}-panel`;

  useGSAP(
    () => {
      if (prevId.current === activeId) return;
      prevId.current = activeId;
      if (!window.matchMedia(MOTION_OK).matches) return;
      gsap.fromTo("[data-car]", { xPercent: -14, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.65 });
      gsap.fromTo("[data-stage-in]", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05 });
    },
    { dependencies: [activeId], scope: stageRef },
  );

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = cars.length - 1;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    setActiveId(cars[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-6">
      {/* Tabs: a swipe row on phones, a vertical list on desktop */}
      <div
        role="tablist"
        aria-label="Choose a vehicle"
        className="reveal -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {cars.map((c, i) => {
          const selected = c.id === activeId;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(c.id)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex min-h-11 shrink-0 snap-start items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 text-left transition-[background-color,color,border-color,box-shadow] duration-200 lg:w-full ${
                selected
                  ? "border-asphalt bg-asphalt text-paper shadow-[var(--shadow-lift)]"
                  : "border-paper-2 bg-milestone text-asphalt hover:border-asphalt/30 hover:bg-white"
              }`}
            >
              <span className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="font-bold">{c.name}</span>
                <span className={`text-xs ${selected ? "text-on-dark-muted" : "text-ink-muted"}`}>{c.seats} seats</span>
              </span>
              <span className={`hidden whitespace-nowrap lg:inline ${selected ? "text-sarson" : "text-ink-muted"}`}>
                <span className="signage text-lg font-bold">{c.perKm}</span>
                <span className="text-xs">/km</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(car.id)}
        className="reveal on-dark relative grid overflow-hidden rounded-3xl bg-asphalt text-paper shadow-[var(--shadow-lift)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
      >
        {/* Car on its road */}
        <div className="relative flex min-h-56 items-end justify-center overflow-hidden bg-asphalt-2 px-6 pb-8 pt-14 md:min-h-0">
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-[58%] rounded-full bg-sarson/15" />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-44 -translate-x-1/2 -translate-y-[70%] rounded-full bg-sarson/20" />
          <span className="absolute left-5 top-5 rounded-full bg-sarson px-3 py-1 text-xs font-bold uppercase tracking-wider text-asphalt">
            {car.category}
          </span>
          <div data-car key={car.id} className="relative w-full max-w-sm">
            {car.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- static SVG illustrations with a fixed size
              <img
                src={car.image}
                alt={car.imageAlt}
                width={320}
                height={150}
                decoding="async"
                className="mx-auto aspect-[32/15] w-full object-contain drop-shadow-[0_18px_18px_rgb(0_0_0/0.35)]"
              />
            ) : (
              <ImagePlaceholder label="Photo coming soon" description={car.imageAlt} aspect="32 / 15" icon="car" />
            )}
          </div>
          <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-4 h-1 opacity-60" />
        </div>

        {/* Details */}
        <div className="flex flex-col p-6 sm:p-7">
          <h3 data-stage-in className="signage text-4xl font-extrabold leading-none sm:text-[2.6rem]">
            {car.name}
          </h3>
          <p data-stage-in className="mt-3 text-[0.95rem] leading-relaxed text-on-dark-muted">
            <span className="font-semibold text-paper">Best for: </span>
            {car.bestFor}
          </p>
          <ul data-stage-in className="mt-4 flex flex-wrap gap-2 text-sm">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-3 px-3 py-1">
              <Users className="size-4 text-sarson" aria-hidden="true" />
              {car.seats} seats
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-3 px-3 py-1">
              <Briefcase className="size-4 text-sarson" aria-hidden="true" />
              {car.luggage}
            </li>
            {car.ac && (
              <li className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-3 px-3 py-1">
                <Snowflake className="size-4 text-sarson" aria-hidden="true" />
                AC
              </li>
            )}
            {car.fuel && (
              <li className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-3 px-3 py-1">
                <Fuel className="size-4 text-sarson" aria-hidden="true" />
                {car.fuel}
              </li>
            )}
          </ul>

          <div data-stage-in className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-asphalt-2 pt-5">
            <p className="text-sm text-on-dark-muted">
              from <span className="signage text-4xl font-extrabold text-sarson">{car.perKm}</span>/km
              {car.minFare && <span className="mt-0.5 block">Minimum fare {car.minFare}</span>}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/book/?vehicle=${car.id}`}
                className={buttonClass("primary", "md", "group/btn")}
                aria-label={`Book the ${car.name}`}
              >
                Book this car
                <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
