import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RouteInfo } from "@/data/routes";
import { lowestRouteFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";

/** A route as a compact "ticket" row: from → to, km and time, and the lowest fixed one-way fare. */
export function RouteTicket({ route, tone = "light" }: { route: RouteInfo; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const fare = lowestRouteFare(route);
  return (
    <Link
      href={`/routes/${route.slug}/`}
      className={`group relative flex items-center justify-between gap-2.5 overflow-hidden rounded-2xl border px-3.5 py-3 transition-[border-color,background-color] duration-200 sm:gap-4 sm:px-5 ${
        dark
          ? "border-asphalt-2 bg-asphalt-2/60 hover:border-sarson/50 hover:bg-asphalt-2"
          : "border-paper-2 bg-milestone hover:border-sarson/60 hover:bg-sarson-soft/40"
      }`}
    >
      <div className="min-w-0 max-sm:flex-1">
        <p className={`flex items-center gap-x-2 font-bold max-sm:flex-wrap ${dark ? "text-paper" : "text-asphalt"}`}>
          <span className="sm:truncate">{route.from}</span>
          <ArrowRight
            className={`size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${dark ? "text-sarson" : "text-sign"}`}
            aria-hidden="true"
          />
          <span className="sm:truncate">{route.to}</span>
        </p>
        <p className={`text-sm max-sm:leading-snug sm:truncate ${dark ? "text-on-dark-muted" : "text-ink-muted"}`}>
          {route.distanceKm} km · {route.time}
        </p>
      </div>
      <span aria-hidden="true" className={`h-9 shrink-0 border-l-2 border-dashed ${dark ? "border-asphalt-3" : "border-paper-2"}`} />
      <p className="shrink-0 text-right leading-tight">
        <span className={`block text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.65rem] lg:tracking-[0.16em] ${dark ? "text-on-dark-muted" : "text-ink-muted"}`}>
          {fare !== undefined ? "From" : "Fare"}
        </span>
        <span className={`signage text-2xl font-extrabold tabular-nums ${dark ? "text-sarson" : "text-asphalt"}`}>
          {fare !== undefined ? formatINR(fare) : "On request"}
        </span>
      </p>
    </Link>
  );
}
