"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Check, PencilLine, Search, X } from "lucide-react";
import type { FareTripType } from "@/data/fares";
import type { VehicleId } from "@/data/fleet";
import { formatINR } from "@/lib/format";
import { MOBILE_BAR, inputClass } from "@/components/booking/fields";
import type { EstimatorRoute } from "./FareEstimator";
import { browseRoutes, highlightParts, queryWords, searchRoutes, type Range, type RouteMatch } from "./routeSearch";
import { shortVehicleName } from "./VehiclePicker";

type Group = { label: string; items: RouteMatch<EstimatorRoute>[] };

const TRIP_NAME: Record<FareTripType, string> = { outstation: "outstation", airport: "airport" };
const OTHER_TRIP: Record<FareTripType, FareTripType> = { outstation: "airport", airport: "outstation" };

/** Popup height limits in px, and the room we want below the field before scrolling it up. */
const POPUP = { min: 176, max: 400, wanted: 300 };

function Highlighted({ text, ranges }: { text: string; ranges: Range[] }) {
  return highlightParts(text, ranges).map((part, i) =>
    part.hit ? (
      <mark key={i} className="rounded-[3px] bg-sarson/50 text-inherit">
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

/** Searchable route field (ARIA combobox). Typing filters; the chosen route stays until another one is picked. */
export function RoutePicker({
  id,
  routes,
  popular,
  tripType,
  selected,
  vehicle,
  onPick,
  onCustom,
}: {
  id: string;
  routes: EstimatorRoute[];
  popular: string[];
  tripType: FareTripType;
  /** Undefined when the visitor enters the distance themselves */
  selected: EstimatorRoute | undefined;
  /** Car whose fixed fare is shown next to each route */
  vehicle: VehicleId;
  onPick: (route: EstimatorRoute) => void;
  onCustom: () => void;
}) {
  const [open, setOpen] = useState(false);
  /** What the visitor is typing; null while the field shows the chosen route. */
  const [typed, setTyped] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chosenText = selected
    ? `${selected.from} → ${selected.to} · ${selected.distanceKm} km`
    : "Other route (km below)";
  const text = typed ?? chosenText;
  // Someone may edit the chosen route's text instead of replacing it: ignore the "· 100 km" part.
  const query = (typed ?? "").replace(/\s*·.*$/, "").trim();
  const searching = queryWords(query).length > 0;

  const { groups, otherTrip } = useMemo((): { groups: Group[]; otherTrip: boolean } => {
    const ofType = (type: FareTripType) => routes.filter((r) => r.fareType === type);
    if (!searching) {
      const browse = browseRoutes(ofType(tripType), popular).map((g) => ({
        label: g.label,
        items: g.routes.map((route) => ({ route, from: [], to: [] })),
      }));
      return { groups: browse, otherTrip: false };
    }
    const hits = searchRoutes(ofType(tripType), query, popular);
    if (hits.length) return { groups: [{ label: "Matching routes", items: hits }], otherTrip: false };
    const others = searchRoutes(ofType(OTHER_TRIP[tripType]), query, popular);
    return others.length
      ? { groups: [{ label: `Matching ${TRIP_NAME[OTHER_TRIP[tripType]]} trips`, items: others }], otherTrip: true }
      : { groups: [], otherTrip: false };
  }, [routes, popular, tripType, query, searching]);

  const flat = groups.flatMap((g) => g.items.map((item) => item.route));
  /** Keyboard order: every route, then "Enter the distance yourself". */
  const customIndex = flat.length;
  const optionId = (index: number) => `${id}-option-${index}`;
  const showsFixedFare = flat.some((r) => r.fares[vehicle] !== undefined);

  const message = groups.length
    ? otherTrip
      ? `No ${TRIP_NAME[tripType]} route matches “${query}”. Pick one below to switch to ${TRIP_NAME[OTHER_TRIP[tripType]]} trips.`
      : ""
    : `No listed route matches “${query}”. Enter the road distance to get an estimate.`;

  function show() {
    if (open) return;
    setActive(-1);
    setOpen(true);
  }

  /** Closes the list and puts the chosen route back in the field. */
  function close() {
    setOpen(false);
    setTyped(null);
    setActive(-1);
  }

  function search(value: string) {
    setTyped(value);
    setOpen(true);
    setActive(queryWords(value).length ? 0 : -1);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function choose(index: number) {
    close();
    if (index === customIndex) {
      onCustom();
      return;
    }
    onPick(flat[index]);
    // On phones, put the keyboard away so the cars and the fare are visible.
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();
  }

  function moveTo(index: number) {
    setActive(index);
    document.getElementById(optionId(index))?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    const { key } = event;
    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();
        show();
      }
      return;
    }
    if (key === "ArrowDown") {
      event.preventDefault();
      moveTo(active >= customIndex ? 0 : active + 1);
    } else if (key === "ArrowUp") {
      event.preventDefault();
      moveTo(active <= 0 ? customIndex : active - 1);
    } else if (key === "Home") {
      event.preventDefault();
      moveTo(0);
    } else if (key === "End") {
      event.preventDefault();
      moveTo(customIndex);
    } else if (key === "Enter") {
      event.preventDefault();
      if (active >= 0) choose(active);
    } else if (key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }

  // After a pick or Escape the field keeps focus: select the route again so typing starts a new search.
  useEffect(() => {
    if (typed === null && document.activeElement === inputRef.current) inputRef.current?.select();
  }, [typed, chosenText]);

  // Tapping a blank area does not blur the field on iOS, so watch for presses outside too.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
        setTyped(null);
        setActive(-1);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Fit the list between the field and the on-screen keyboard (or the window's bottom edge).
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const fit = () => {
      const root = rootRef.current;
      const popup = popupRef.current;
      if (!root || !popup) return POPUP.wanted;
      const barTop = window.innerHeight - (window.innerWidth < 768 ? MOBILE_BAR : 0);
      const bottom = viewport ? Math.min(viewport.offsetTop + viewport.height, barTop) : barTop;
      const room = bottom - root.getBoundingClientRect().bottom - 16;
      popup.style.maxHeight = `${Math.min(POPUP.max, Math.max(POPUP.min, room))}px`;
      return room;
    };
    const fitAndReveal = () => {
      if (fit() < POPUP.wanted) rootRef.current?.scrollIntoView({ block: "start" });
    };
    fitAndReveal();
    viewport?.addEventListener("resize", fitAndReveal);
    window.addEventListener("scroll", fit, { passive: true });
    return () => {
      viewport?.removeEventListener("resize", fitAndReveal);
      window.removeEventListener("scroll", fit);
    };
  }, [open]);

  const optionClass = (index: number) =>
    `cursor-pointer rounded-lg px-3 transition-colors duration-100 ${active === index ? "bg-sarson-soft" : ""}`;

  return (
    <div
      ref={rootRef}
      className="relative max-sm:-scroll-mt-4"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sign max-sm:left-3.5" aria-hidden="true" />
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="search"
        placeholder="Search a city, e.g. Shimla"
        className={`${inputClass} h-[3.375rem] truncate pl-12 pr-12 font-semibold placeholder:font-normal max-sm:pl-11 max-sm:placeholder:text-[0.9rem] ${
          // the clear button is gone when the field is empty, so the hint may use its space
          text === "" ? "max-sm:pr-3" : ""
        } ${typed === null ? "peer max-sm:not-focus:text-transparent" : ""}`}
        value={text}
        onChange={(event) => search(event.target.value)}
        onFocus={(event) => event.target.select()}
        onClick={(event) => {
          if (typed === null) event.currentTarget.select();
          show();
        }}
        onKeyDown={onKeyDown}
      />
      {/* An input cannot wrap, so on phones the chosen route is drawn over it until the field is being edited.
          The distance is left out: it is shown under the field. */}
      {typed === null && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[2.875rem] right-12 flex items-center font-semibold leading-tight text-asphalt peer-focus:hidden sm:hidden forced-colors:hidden"
        >
          {selected ? `${selected.from} → ${selected.to}` : chosenText}
        </span>
      )}
      {text !== "" && (
        <button
          type="button"
          // keyboard users clear with Delete: focusing the field selects its text
          tabIndex={-1}
          aria-label="Clear and search again"
          className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-paper hover:text-asphalt"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            search("");
            inputRef.current?.focus();
          }}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}

      <p role="status" className="sr-only">
        {open && (message || `${flat.length} ${flat.length === 1 ? "route" : "routes"}`)}
      </p>

      {open && (
        <div
          ref={popupRef}
          // keep focus (and the phone keyboard) in the field while the list is used
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-2 flex max-h-[25rem] flex-col overflow-hidden rounded-2xl border border-asphalt-3/25 bg-milestone shadow-[0_24px_48px_-16px_rgb(23_25_30/0.45)]"
        >
          {message && (
            <p aria-hidden="true" className="shrink-0 break-words px-4 pb-2 pt-3 text-sm text-ink-muted">
              {message}
            </p>
          )}
          <div id={`${id}-list`} role="listbox" aria-label="Routes" className="flex min-h-0 flex-1 flex-col">
            {groups.length > 0 && (
              <div ref={scrollRef} role="presentation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1.5 pb-1.5">
                {groups.map((group, g) => {
                  const first = groups.slice(0, g).reduce((n, x) => n + x.items.length, 0);
                  return (
                    <div key={group.label} role="group" aria-labelledby={`${id}-group-${g}`}>
                      <div className="sticky top-0 z-10 flex items-baseline justify-between gap-3 bg-milestone px-3 pb-1 pt-2.5 text-xs">
                        <span id={`${id}-group-${g}`} className="font-bold uppercase tracking-[0.1em] text-ink-muted">
                          {group.label}
                        </span>
                        {showsFixedFare && (
                          <span aria-hidden="true" className="min-w-0 text-right font-semibold text-ink-muted lg:truncate">
                            {shortVehicleName(vehicle)}, one way
                          </span>
                        )}
                      </div>
                      {group.items.map(({ route, from, to }, i) => {
                        const index = first + i;
                        const fare = route.fares[vehicle];
                        const chosen = route.slug === selected?.slug;
                        return (
                          <div
                            key={route.slug}
                            id={optionId(index)}
                            role="option"
                            aria-selected={chosen}
                            aria-label={`${route.from} to ${route.to}, ${route.distanceKm} km, ${route.time}${
                              fare === undefined ? "" : `, fixed one-way fare ${formatINR(fare)} by ${shortVehicleName(vehicle)}`
                            }`}
                            className={`${optionClass(index)} flex min-h-14 scroll-mt-12 items-center justify-between gap-3 py-2 lg:scroll-mt-9`}
                            onMouseMove={() => setActive(index)}
                            onClick={() => choose(index)}
                          >
                            <span className="min-w-0">
                              <span className="block text-[0.95rem] font-semibold leading-snug text-asphalt">
                                <Highlighted text={route.from} ranges={from} /> <span className="text-ink-muted">→</span>{" "}
                                <Highlighted text={route.to} ranges={to} />
                                {chosen && <Check className="ml-1.5 inline size-4 text-sign" strokeWidth={3} aria-hidden="true" />}
                              </span>
                              <span className="mt-0.5 block text-xs tabular-nums text-ink-muted">
                                {route.distanceKm} km · {route.time}
                              </span>
                            </span>
                            <span className="shrink-0 text-right">
                              {fare === undefined ? (
                                <span className="text-xs text-ink-muted">Per-km fare</span>
                              ) : (
                                <>
                                  <span className="block text-sm font-bold tabular-nums text-asphalt">{formatINR(fare)}</span>
                                  <span className="block text-xs font-semibold text-sign">Fixed</span>
                                </>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
            <div role="presentation" className={`shrink-0 p-1.5 ${groups.length ? "border-t border-paper-2" : ""}`}>
              <div
                id={optionId(customIndex)}
                role="option"
                aria-selected={!selected}
                className={`${optionClass(customIndex)} flex min-h-11 items-center gap-2.5 py-2 text-sm font-semibold text-asphalt`}
                onMouseMove={() => setActive(customIndex)}
                onClick={() => choose(customIndex)}
              >
                <PencilLine className="size-4 shrink-0 text-sign" aria-hidden="true" />
                <span>
                  {groups.length > 0 && <span className="font-normal text-ink-muted">Route not listed? </span>}
                  Enter the distance yourself
                </span>
                {!selected && <Check className="ml-auto size-4 text-sign" strokeWidth={3} aria-hidden="true" />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
