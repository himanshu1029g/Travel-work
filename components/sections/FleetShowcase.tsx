"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Fuel, Luggage, Snowflake, Users, type LucideIcon } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { VehiclePhoto } from "@/components/fleet/VehiclePhoto";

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

/** How long the mouse must rest on a row before the preview follows, so a quick sweep does not flicker. */
const HOVER_DELAY = 70;

/** Text that shares a grid cell with the other cars' text: only the active one is shown (and reachable). */
const stacked = (on: boolean) =>
  on
    ? "visible translate-y-0 opacity-100 transition-[opacity,transform] duration-200 ease-out"
    : "invisible translate-y-2 opacity-0";

function Spec({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
      <Icon className="size-[1.1rem] shrink-0 text-sarson" aria-hidden="true" />
      {children}
    </li>
  );
}

/**
 * Vehicle picker: a list of cars beside a photo "stage". Hovering a row with a mouse previews that
 * car, as do keyboard focus and the arrow keys; on touch a tap does it. The last car stays selected.
 *
 * Every car's photo and details are always mounted, stacked in the same grid cell. So the photos are
 * loaded before they are needed, the stage is always as tall as its longest car, and a change is only
 * a CSS transition that can be interrupted at any point.
 */
export function FleetShowcase({ cars, initialId }: { cars: ShowcaseCar[]; initialId: string }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(cars.some((c) => c.id === initialId) ? initialId : cars[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);

  const tabId = (id: string) => `${uid}-tab-${id}`;
  const panelId = `${uid}-panel`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function select(id: string) {
    window.clearTimeout(timer.current);
    setActiveId(id);
  }

  function onPointerEnter(e: PointerEvent, id: string) {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActiveId(id), HOVER_DELAY);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = cars.length - 1;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    select(cars[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-7 sm:gap-4 lg:grid-cols-[20.5rem_minmax(0,1fr)] lg:gap-6">
      {/* Tabs: a swipe row on phones, a vertical list on desktop */}
      <div
        role="tablist"
        aria-label="Choose a vehicle"
        onPointerLeave={() => window.clearTimeout(timer.current)}
        className="reveal -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-0 lg:divide-y lg:divide-paper-2 lg:overflow-visible lg:px-0 lg:pb-0"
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
              onPointerEnter={(e) => onPointerEnter(e, c.id)}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) select(c.id);
              }}
              onClick={() => select(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`flex min-h-12 shrink-0 snap-start items-center justify-between gap-3 rounded-xl border px-4 py-2 text-left transition-[background-color,color] duration-150 lg:w-full lg:flex-1 lg:border-0 lg:px-4 ${
                selected
                  ? "border-asphalt bg-asphalt text-paper hover:bg-asphalt hover:text-paper"
                  : "border-paper-2 bg-milestone text-asphalt hover:bg-sarson-soft hover:text-asphalt lg:bg-transparent"
              }`}
            >
              <span className="min-w-0 whitespace-nowrap leading-tight">
                <span className="font-bold">{c.name}</span>
                <span className={`block text-xs lg:ml-2 lg:inline ${selected ? "text-on-dark-muted" : "text-ink-muted"}`}>
                  {c.seats}
                  <span className="lg:sr-only"> seats</span>
                </span>
              </span>
              <span className={`hidden whitespace-nowrap lg:inline ${selected ? "text-sarson" : "text-asphalt"}`}>
                <span className="signage text-lg font-bold tabular-nums">{c.perKm}</span>
                <span className="text-xs">/km</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage */}
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(activeId)}
        className="reveal on-dark grid overflow-hidden rounded-3xl bg-asphalt text-paper shadow-[var(--shadow-lift)] md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col">
          {/* Photos, stacked. The new one fades in over the old one, which only goes once it is covered. */}
          <div className="relative aspect-[16/10] overflow-hidden bg-asphalt-2">
            {cars.map((c) => {
              const on = c.id === activeId;
              return (
                <div
                  key={c.id}
                  aria-hidden={!on}
                  className={`absolute inset-0 ${
                    on
                      ? "z-10 scale-100 opacity-100 transition-[opacity,transform] duration-300 ease-out"
                      : "z-0 scale-[1.04] opacity-0 transition-[opacity,transform] delay-300 duration-0"
                  }`}
                >
                  <VehiclePhoto src={c.image} alt={c.imageAlt} />
                </div>
              );
            })}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-1 bg-sarson" />
          </div>

          {/* Seats, bags and fuel under the photo */}
          <div className="grid flex-1 bg-asphalt-2">
            {cars.map((c) => {
              const on = c.id === activeId;
              return (
                <ul
                  key={c.id}
                  className={`grid grid-cols-3 items-center gap-3 px-4 py-3 text-sm leading-snug [grid-area:1/1] sm:px-6 sm:py-3.5 ${stacked(on)}`}
                >
                  <Spec icon={Users}>{c.seats} seats</Spec>
                  <Spec icon={Luggage}>{c.luggage}</Spec>
                  {(c.ac || c.fuel) && (
                    <Spec icon={c.ac ? Snowflake : Fuel}>{[c.ac && "AC", c.fuel].filter(Boolean).join(", ")}</Spec>
                  )}
                </ul>
              );
            })}
          </div>
        </div>

        {/* Details, stacked in one cell so the stage keeps the height of the longest car */}
        <div className="grid">
          {cars.map((c) => {
            const on = c.id === activeId;
            return (
              <div
                key={c.id}
                inert={!on}
                className={`flex flex-col p-4 [grid-area:1/1] sm:p-6 ${stacked(on)}`}
              >
                <p className="text-sm font-semibold text-sarson">{c.category}</p>
                <h3 className="signage mt-1 text-3xl font-extrabold leading-none">{c.name}</h3>
                <p className="mb-4 mt-2.5 leading-normal text-on-dark-muted sm:mb-5 sm:mt-4 sm:leading-relaxed">{c.bestFor}</p>

                <div className="mt-auto border-t border-asphalt-3 pt-3 sm:pt-4">
                  <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-on-dark-muted">
                    <span>
                      <span className="signage text-4xl font-extrabold leading-none text-sarson">{c.perKm}</span>/km
                    </span>
                    {c.minFare && <span>Minimum fare {c.minFare}</span>}
                  </p>
                  <Link
                    href={`/book/?vehicle=${c.id}`}
                    className={buttonClass("primary", "md", "group/btn mt-3 w-full sm:mt-4")}
                    aria-label={`Book the ${c.name}`}
                  >
                    Book this car
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
