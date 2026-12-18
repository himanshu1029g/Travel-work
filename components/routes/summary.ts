import { popularRouteSlugs, routeHubs, type RouteInfo } from "@/data/routes";
import { lowestRouteFare } from "@/lib/fare";
import { regionOf, type RegionId } from "./regions";

/** The few fields a route row or card needs. Keeps the full route texts out of the client bundle. */
export type RouteSummary = {
  slug: string;
  from: string;
  to: string;
  hub: string;
  airport: boolean;
  region: RegionId;
  km: number;
  /** Typical drive time without the "about", e.g. "1 hr 45 min" */
  time: string;
  /** Cheapest fixed one-way fare (₹), or null when every car is quoted */
  fare: number | null;
  /** Lower is more popular */
  rank: number;
};

/** Server-side only: turns a full route into the small object the listing components use. */
export function toSummary(r: RouteInfo): RouteSummary {
  const pop = popularRouteSlugs.indexOf(r.slug);
  return {
    slug: r.slug,
    from: r.from,
    to: r.to,
    hub: r.hub,
    airport: r.fareType === "airport",
    region: regionOf(r, routeHubs[0]),
    km: r.distanceKm,
    time: r.time.replace(/^about\s+/i, ""),
    fare: lowestRouteFare(r) ?? null,
    rank: pop >= 0 ? pop : r.priority === "required" ? 100 : 200,
  };
}
