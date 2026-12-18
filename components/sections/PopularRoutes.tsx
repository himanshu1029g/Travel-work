import Link from "next/link";
import { ArrowUpRight, Calculator, Clock, Plane } from "lucide-react";
import { popularRouteSlugs, routes, type RouteInfo } from "@/data/routes";
import { formatINR } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { ScreenHeading } from "./ScreenHeading";
import { buttonClass } from "@/components/ui/Button";

/** Cheapest fixed one-way fare on a route, or null when every car is quoted on WhatsApp. */
function fromFare(r: RouteInfo) {
  const list = Object.values(r.fares).filter((n): n is number => typeof n === "number");
  return list.length ? Math.min(...list) : null;
}

/** Compact dark route tile: a mini milestone (km) + destination + time + "from" fare. */
function RouteTile({ route }: { route: RouteInfo }) {
  const fare = fromFare(route);
  const airport = route.fareType === "airport";
  return (
    <Link
      href={`/routes/${route.slug}/`}
      className="group relative flex h-full items-center gap-3 rounded-2xl border border-asphalt-3/70 bg-asphalt-2 p-3 sm:gap-4 sm:p-3.5 sm:pr-4 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-sarson/70 hover:bg-[#292d35]"
    >
      {/* mini milestone stone */}
      <span
        aria-hidden="true"
        className="flex w-15 shrink-0 sm:w-[4.25rem] flex-col overflow-hidden rounded-t-full rounded-b-lg bg-milestone text-center shadow-[0_8px_18px_-10px_rgb(0_0_0/0.7)]"
      >
        <span className="h-4 bg-sarson" />
        <span className="signage pt-1 text-2xl font-extrabold leading-none text-asphalt tabular-nums">{route.distanceKm}</span>
        <span className="pb-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.65rem] lg:tracking-[0.14em] text-ink-muted">km</span>
      </span>

      <div className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.7rem] lg:tracking-[0.16em] text-on-dark-muted">
          {airport && <Plane className="size-3.5 text-sarson" aria-hidden="true" />}
          {airport ? "Airport" : "Outstation"}
        </span>
        <h3 className="signage mt-0.5 text-[1.35rem] font-extrabold leading-tight text-paper sm:line-clamp-2">
          {route.to}
          <span className="sr-only"> taxi from {route.from}</span>
        </h3>
        <span className="mt-0.5 flex items-center gap-1.5 text-sm text-on-dark-muted">
          <Clock className="size-3.5" aria-hidden="true" /> {route.time.replace(/^about /, "~")}
        </span>
      </div>

      <span className="shrink-0 text-right">
        {fare !== null ? (
          <>
            <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.06em] lg:text-[0.7rem] lg:tracking-[0.12em] text-on-dark-muted">from</span>
            <span className="signage block text-xl font-extrabold text-sarson tabular-nums">{formatINR(fare)}</span>
          </>
        ) : (
          <span className="block text-sm font-semibold text-sarson">Get quote</span>
        )}
      </span>
      <ArrowUpRight
        className="absolute right-2.5 top-2.5 size-4 text-on-dark-muted opacity-0 transition-[opacity,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
        aria-hidden="true"
      />
    </Link>
  );
}

export function PopularRoutes() {
  const list = popularRouteSlugs.map((s) => routes.find((r) => r.slug === s)).filter((r) => r !== undefined);
  return (
    <section
      aria-labelledby="routes-title"
      className="on-dark relative overflow-hidden bg-asphalt py-12 text-paper sm:py-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center"
    >
      <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 top-0 opacity-80" />
      {/* soft golden-hour glow, decorative */}
      <div
        aria-hidden="true"
        data-parallax="-10"
        className="pointer-events-none absolute -left-40 top-1/3 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.16),transparent_65%)]"
      />

      <Container className="relative grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-[0.82fr_1.6fr] lg:items-center lg:gap-14">
        <div>
          <ScreenHeading
            id="routes-title"
            tone="dark"
            index="05" label="Popular routes" layout="stack"
            title="Where Ludhiana travels"
            intro="Fixed one-way fares, real distances and road notes for every trip out of the city."
          />
          <dl className="reveal mt-5 grid max-w-sm sm:mt-7 grid-cols-2 gap-3">
            <div className="rounded-2xl border border-asphalt-3/70 bg-asphalt-2 px-4 py-2.5 sm:py-3">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-on-dark-muted">Routes</dt>
              <dd className="signage text-3xl font-extrabold text-sarson">{routes.length}</dd>
            </div>
            <div className="rounded-2xl border border-asphalt-3/70 bg-asphalt-2 px-4 py-2.5 sm:py-3">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-on-dark-muted">Support</dt>
              <dd className="signage text-3xl font-extrabold text-sarson">24x7</dd>
            </div>
          </dl>
          <div className="reveal mt-5 flex flex-wrap gap-2.5 max-sm:[&>a]:grow max-sm:[&>a]:px-3 sm:mt-7 sm:gap-3">
            <Link href="/routes/" className={buttonClass("primary")}>
              All {routes.length} routes <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/fare-estimator/" className={buttonClass("outline-light")}>
              <Calculator className="size-4" aria-hidden="true" /> Fare estimator
            </Link>
          </div>
        </div>

        <ul className="rail gap-3 sm:grid sm:grid-cols-2" aria-label="Popular routes, swipe for more">
          {list.map((r) => (
            <li key={r.slug} className="reveal">
              <RouteTile route={r} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
