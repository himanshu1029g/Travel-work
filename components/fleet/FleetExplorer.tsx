"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type FleetGroup = {
  id: string;
  label: string;
  /** Seat range, e.g. "Up to 4 people" */
  hint: string;
  /** Closing tile shown after the group's cars when the filter is on */
  tile: ReactNode;
};
export type FleetItem = { id: string; group: string; node: ReactNode };

/**
 * Group-size filter over one swipeable row of server-rendered vehicle cards, with arrow buttons on
 * larger screens. Cards are only hidden, never unmounted, so every vehicle stays in the HTML and
 * `#vehicle-id` anchors keep working.
 */
export function FleetExplorer({ groups, items }: { groups: FleetGroup[]; items: FleetItem[] }) {
  const [active, setActive] = useState("all");
  const [edge, setEdge] = useState({ start: true, end: false });
  const railRef = useRef<HTMLUListElement>(null);
  const shown = active === "all" ? items.length : items.filter((i) => i.group === active).length;

  const measure = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  // Keep the arrows in step with the row's width and the number of cards in it
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);
  useEffect(() => {
    railRef.current?.scrollTo({ left: 0, behavior: "instant" });
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [active, measure]);

  // A link to /fleet/#vehicle-id (e.g. from the table below) should never land on a hidden card.
  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!items.some((i) => i.id === id)) return;
      setActive("all");
      // wait for the cards to show and the row to reset before scrolling to the card
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center", inline: "center" })),
      );
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [items]);

  function choose(id: string) {
    setActive(id);
    // drop an old #vehicle-id so clicking the same link again still works
    if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }

  function step(dir: 1 | -1) {
    const el = railRef.current;
    const card = el?.querySelector<HTMLElement>("li:not([hidden])");
    if (!el || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 16) * 2, behavior: calm ? "instant" : "smooth" });
  }

  const options = [{ id: "all", label: "All vehicles", hint: `${items.length} to choose from` }, ...groups];
  const arrow =
    "grid size-12 place-items-center rounded-full border border-asphalt text-asphalt transition-colors duration-200 hover:bg-asphalt hover:text-paper disabled:border-paper-2 disabled:text-ink-muted/50 disabled:hover:bg-transparent disabled:hover:text-ink-muted/50";

  return (
    <div>
      <div className="flex items-center justify-between gap-6">
        <div
          role="group"
          aria-label="Filter vehicles by group size"
          className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-paper-2 p-1 sm:w-auto sm:grid-cols-4"
        >
          {options.map((o) => {
            const on = o.id === active;
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(o.id)}
                className={`min-h-12 rounded-xl px-3 py-1.5 text-left transition-colors duration-200 sm:px-4 ${
                  on ? "bg-asphalt text-paper hover:bg-asphalt hover:text-paper" : "text-asphalt hover:bg-milestone"
                }`}
              >
                <span className="block text-sm font-bold leading-tight">{o.label}</span>
                <span className={`block text-xs leading-tight ${on ? "text-sarson" : "text-ink-muted"}`}>{o.hint}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="sr-only">
          Showing {shown} of {items.length} vehicles
        </p>
        <div className={`hidden gap-2 lg:flex ${edge.start && edge.end ? "lg:invisible" : ""}`}>
          <button type="button" aria-label="Previous vehicles" disabled={edge.start} onClick={() => step(-1)} className={arrow}>
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next vehicles" disabled={edge.end} onClick={() => step(1)} className={arrow}>
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={railRef}
        onScroll={measure}
        className="-mx-4 mt-3 flex snap-x snap-proximity scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-5 pt-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.id}
            id={item.id}
            hidden={active !== "all" && item.group !== active}
            className="w-[84%] max-w-80 shrink-0 snap-start scroll-mt-28 rounded-3xl target:outline-3 target:outline-offset-2 target:outline-sarson sm:w-80"
          >
            {item.node}
          </li>
        ))}
        {groups.map((g) => (
          <li key={`tile-${g.id}`} hidden={active !== g.id} className="w-[84%] max-w-80 shrink-0 snap-start sm:w-80 sm:max-w-none lg:min-w-80 lg:flex-1">
            {g.tile}
          </li>
        ))}
      </ul>
    </div>
  );
}
