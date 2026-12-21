"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDown, Plane, Route as RouteIcon, Search, X } from "lucide-react";
import { site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { ScrollTrigger } from "@/components/motion/gsap";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ScreenHeading } from "@/components/sections/ScreenHeading";
import { applyFilters, bands, filtersToQuery, isFiltered, noFilters, parseFilters, sortRoutes, sorts, type Filters, type Sort } from "./filter";
import { regions } from "./regions";
import { RouteBoard } from "./RouteBoard";
import type { RouteSummary } from "./summary";

const subscribeUrl = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};
const readUrl = () => window.location.search;
const readUrlOnServer = () => "";

const selectClass =
  "block min-h-12 w-full cursor-pointer appearance-none truncate rounded-xl border-[1.5px] border-paper-2 bg-paper/50 py-2 pl-2.5 pr-6.5 text-base font-semibold text-asphalt transition-[border-color,box-shadow] duration-150 hover:border-asphalt-3/40 focus:border-asphalt focus:outline-hidden focus:ring-4 focus:ring-sarson/40 min-[400px]:pl-3.5 min-[400px]:pr-8 sm:pr-10";

/**
 * The /routes/ finder: search + filters on top, then either the grouped board (nothing chosen) or
 * one flat result list. The default, server-rendered state contains every route link.
 *
 * Filters start from the URL query and are written back with history.replaceState, so a filtered
 * view can be shared. useSearchParams is avoided on purpose: in a static export it would drop this
 * whole tree from the prerendered HTML.
 */
export function RoutesExplorer({
  routes,
  hubs,
  featured,
}: {
  routes: RouteSummary[];
  hubs: string[];
  /** Server-rendered "popular" block, shown while nothing is filtered */
  featured: ReactNode;
}) {
  const search = useSyncExternalStore(subscribeUrl, readUrl, readUrlOnServer);
  const fromUrl = useMemo(() => parseFilters(search, hubs), [search, hubs]);
  // null until the visitor changes something; then this is the source of truth
  const [local, setLocal] = useState<Filters | null>(null);
  const f = local ?? fromUrl;
  const inputRef = useRef<HTMLInputElement>(null);
  const urlTimer = useRef<number | undefined>(undefined);
  const refreshTimer = useRef<number | undefined>(undefined);

  const active = isFiltered(f);
  const results = useMemo(() => applyFilters(routes, f), [routes, f]);
  const key = filtersToQuery(f);

  // The page gets shorter or longer: let scroll-triggered sections below re-measure
  const remeasure = () => {
    window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  };
  useEffect(remeasure, [key]);
  useEffect(
    () => () => {
      window.clearTimeout(urlTimer.current);
      window.clearTimeout(refreshTimer.current);
    },
    [],
  );

  function update(patch: Partial<Filters>) {
    const next = { ...f, ...patch };
    setLocal(next);
    window.clearTimeout(urlTimer.current);
    urlTimer.current = window.setTimeout(() => {
      const qs = filtersToQuery(next);
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
    }, 300);
  }

  function clearAll() {
    update(noFilters);
    inputRef.current?.focus();
  }

  const q = f.q.trim();
  const groups = useMemo(() => {
    const sorted = sortRoutes(routes, "popular");
    return regions.map((g) => ({ ...g, list: sorted.filter((r) => r.region === g.id) })).filter((g) => g.list.length > 0);
  }, [routes]);
  // For the empty state: does the typed text match once the other filters are dropped?
  const withoutChips = q && results.length === 0 ? applyFilters(routes, { ...noFilters, q: f.q }).length : 0;

  return (
    <>
      {/* ---------- finder ---------- */}
      <Container data-js-only className="relative z-10 -mt-8">
        <form
          role="search"
          aria-label="Find a taxi route"
          onSubmit={(e) => {
            e.preventDefault();
            inputRef.current?.blur(); // closes the phone keyboard
          }}
          className="rounded-3xl border border-paper-2 bg-milestone p-3.5 shadow-[var(--shadow-lift)] sm:p-5"
        >
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_13rem_13rem] lg:items-end">
            <div className="col-span-2 lg:col-span-1">
              <label htmlFor="route-search" className="mb-1.5 block text-sm font-semibold">
                Where are you going?
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-asphalt" aria-hidden="true" />
                <input
                  ref={inputRef}
                  id="route-search"
                  type="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  placeholder="Try Shimla or Delhi"
                  value={f.q}
                  maxLength={80}
                  onChange={(e) => update({ q: e.target.value })}
                  className="block min-h-14 w-full rounded-xl border-2 border-asphalt bg-milestone py-2 pl-12 pr-12 text-lg font-semibold text-asphalt placeholder:font-normal placeholder:text-ink-muted focus:outline-hidden focus:ring-4 focus:ring-sarson/60 lg:min-h-12 [&::-webkit-search-cancel-button]:hidden"
                />
                {f.q && (
                  <button
                    type="button"
                    onClick={() => {
                      update({ q: "" });
                      inputRef.current?.focus();
                    }}
                    className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-ink-muted hover:text-asphalt"
                  >
                    <X className="size-5" aria-hidden="true" />
                    <span className="sr-only">Clear search</span>
                  </button>
                )}
              </div>
            </div>
            <Select id="route-from" label="Starting from" value={f.from} onChange={(v) => update({ from: v })}>
              <option value="">Any city</option>
              {hubs.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </Select>
            <Select id="route-sort" label="Sort by" value={f.sort} onChange={(v) => update({ sort: v as Sort })}>
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </div>

          <div className="mt-3 flex flex-col gap-x-4 gap-y-2 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter routes"
              className="relative -mx-3.5 flex gap-2 overflow-x-auto px-3.5 py-1.5 [scrollbar-width:none] sm:-mx-5 sm:px-5 lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <Chip on={f.type === "airport"} onClick={() => update({ type: f.type === "airport" ? "" : "airport" })}>
                <Plane className="size-4" aria-hidden="true" /> Airport
              </Chip>
              <Chip on={f.type === "outstation"} onClick={() => update({ type: f.type === "outstation" ? "" : "outstation" })}>
                <RouteIcon className="size-4" aria-hidden="true" /> Outstation
              </Chip>
              <span aria-hidden="true" className="my-2 w-px shrink-0 bg-paper-2" />
              {bands.map((b) => (
                <Chip key={b.value} on={f.band === b.value} onClick={() => update({ band: f.band === b.value ? "" : b.value })}>
                  {b.label}
                </Chip>
              ))}
            </div>
            <div className="flex min-h-11 items-center justify-between gap-4 lg:justify-end">
              <p role="status" aria-live="polite" className="text-sm text-ink-muted">
                <strong className="text-base tabular-nums text-asphalt">{results.length}</strong>{" "}
                {results.length === 1 ? "route" : "routes"}
                {active && ` of ${routes.length}`}
              </p>
              {active && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-sign underline-offset-4 hover:underline"
                >
                  <X className="size-4" aria-hidden="true" /> Clear all
                </button>
              )}
            </div>
          </div>
        </form>
      </Container>

      {/* ---------- popular (hidden, not unmounted, while filtering) ---------- */}
      <div hidden={active}>{featured}</div>

      {active ? (
        <section aria-labelledby="results-title" className="pb-14 pt-8 sm:pb-16">
          <Container>
            <h2 id="results-title" className={results.length ? "mb-4 break-words text-2xl font-extrabold sm:text-3xl" : "sr-only"}>
              {q ? `Routes for “${q}”` : results.length === routes.length ? "All routes" : "Matching routes"}
            </h2>
            {results.length > 0 ? (
              <>
                <div className="overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)]">
                  <RouteBoard key={key} routes={results} limit={16} phoneLimit={10} onToggle={remeasure} />
                </div>
                <FareNote />
              </>
            ) : (
              <div className="on-dark grid gap-6 rounded-3xl bg-asphalt p-5 text-paper sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="min-w-0">
                  <p className="signage break-words text-3xl font-extrabold leading-none sm:text-4xl">
                    {q ? `“${q}” is not on this board` : "Nothing matches these filters"}
                  </p>
                  <p className="mt-3 max-w-xl text-on-dark-muted">
                    We drive all over North India, including places without their own page. Send us the pickup and drop and we will
                    reply with a fare.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={waLink(
                      q ? `Hello ${site.name}, please share the taxi fare for: ${q}` : `Hello ${site.name}, I need a taxi fare for a route.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("whatsapp")}
                  >
                    <WhatsAppIcon className="size-5" /> Ask for the fare on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => (withoutChips > 0 ? update({ ...noFilters, q: f.q }) : clearAll())}
                    className={buttonClass("outline-light")}
                  >
                    {withoutChips > 0
                      ? `Remove filters (${withoutChips} ${withoutChips === 1 ? "match" : "matches"})`
                      : `See all ${routes.length} routes`}
                  </button>
                </div>
              </div>
            )}
          </Container>
        </section>
      ) : (
        <section aria-labelledby="board-title" className="border-t border-paper-2 bg-paper-2/40 py-12 sm:py-14">
          <Container>
            <ScreenHeading
              index="02"
              label="All routes"
              id="board-title"
              title="The full board, by region"
              intro="Every route page has road notes, travel tips and the fare for each car."
            />
            <div className="mt-7 space-y-5">
              {groups.map((g) => {
                const kms = g.list.map((r) => r.km);
                const fares = g.list.map((r) => r.fare).filter((n) => n !== null);
                return (
                  <section
                    key={g.id}
                    aria-labelledby={`region-${g.id}`}
                    className="grid overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] lg:grid-cols-[15rem_minmax(0,1fr)]"
                  >
                    <div className="on-dark relative flex flex-col gap-2 overflow-hidden bg-asphalt px-4 py-4 text-paper sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-5 lg:flex-col lg:items-start lg:justify-start lg:gap-5 lg:p-6">
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-sarson lg:inset-y-0 lg:right-auto lg:h-auto lg:w-1.5" />
                      <div>
                        <h3 id={`region-${g.id}`} className="signage text-[1.6rem] font-extrabold leading-none lg:text-[1.9rem]">
                          {g.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-snug text-on-dark-muted">{g.blurb}</p>
                      </div>
                      <p className="flex shrink-0 gap-x-2 text-sm leading-snug text-on-dark-muted sm:block sm:text-right lg:text-left">
                        <span className="block font-bold text-sarson">
                          {g.list.length} {g.list.length === 1 ? "route" : "routes"}
                        </span>
                        <span className="hidden lg:block">
                          {Math.min(...kms)} to {Math.max(...kms)} km
                        </span>
                        {fares.length > 0 && <span className="block">from {formatINR(Math.min(...fares))}</span>}
                      </p>
                    </div>
                    <RouteBoard routes={g.list} limit={8} phoneLimit={5} lead={g.id.startsWith("to-") ? "from" : "to"} onToggle={remeasure} />
                  </section>
                );
              })}
            </div>
            <FareNote />
          </Container>
        </section>
      )}
    </>
  );
}

function FareNote() {
  return (
    <p className="mt-4 text-sm text-ink-muted">
      Fares are one way, for the lowest-priced car on that route. Toll tax and parking are extra. Drive times are typical for daytime.
    </p>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 max-[359px]:col-span-2 max-[359px]:flex max-[359px]:items-center max-[359px]:gap-2">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold max-[359px]:mb-0 max-[359px]:w-23 max-[359px]:shrink-0">
        {label}
      </label>
      <div className="relative min-w-0 max-[359px]:flex-1">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-ink-muted sm:right-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Toggle chip. Selected and idle styles never share a class, so hover cannot darken selected text. */
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] px-4 text-sm font-semibold transition-[background-color,border-color,color] duration-150 ${
        on
          ? "border-asphalt bg-asphalt text-paper hover:bg-asphalt-2 hover:text-paper [&>svg]:text-sarson"
          : "border-paper-2 bg-milestone text-asphalt hover:border-asphalt-3/50 hover:bg-sarson-soft"
      }`}
    >
      {children}
    </button>
  );
}
