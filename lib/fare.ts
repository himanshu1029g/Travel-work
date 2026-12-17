import { rates } from "@/data/fares";
import type { VehicleId } from "@/data/fleet";
import type { RouteInfo } from "@/data/routes";

export type FareBasis = "route" | "km" | "minimum";

export type FareEstimate = {
  perKm: number;
  minFare: number | null;
  waitPerMin: number;
  /** km actually billed (2× for round trip) */
  billedKm: number;
  distanceCharge: number;
  total: number;
  /** where the total came from: fixed route fare, km × rate, or the minimum fare */
  basis: FareBasis;
};

/**
 * One way: the route's fixed fare if given, else km × per-km (never below the minimum fare).
 * Round trip: 2 × km × per-km (never below the minimum, and never below the one-way fixed fare).
 */
export function estimateFare(
  vehicle: VehicleId,
  oneWayKm: number,
  opts: { roundTrip?: boolean; routeFare?: number } = {},
): FareEstimate {
  const rate = rates[vehicle];
  const km = Math.max(0, Math.round(oneWayKm));
  const billedKm = opts.roundTrip ? km * 2 : km;
  const distanceCharge = billedKm * rate.perKm;
  let total = distanceCharge;
  let basis: FareBasis = "km";
  if (rate.minFare !== null && km > 0 && total < rate.minFare) {
    total = rate.minFare;
    basis = "minimum";
  }
  if (opts.routeFare !== undefined && (!opts.roundTrip || opts.routeFare > total)) {
    total = opts.routeFare;
    basis = "route";
  }
  return { perKm: rate.perKm, minFare: rate.minFare, waitPerMin: rate.waitPerMin, billedKm, distanceCharge, total, basis };
}

/** Fixed one-way fare for a car on a route, if the route lists one. */
export const routeFare = (route: Pick<RouteInfo, "fares">, vehicle: VehicleId) => route.fares[vehicle];

/** Cheapest fixed one-way fare on a route, if any. */
export function lowestRouteFare(route: Pick<RouteInfo, "fares">) {
  const list = Object.values(route.fares).filter((n): n is number => typeof n === "number");
  return list.length ? Math.min(...list) : undefined;
}

/** Per-km rate for a vehicle ("from ₹X/km"). */
export function fromPerKm(vehicle: VehicleId) {
  return rates[vehicle].perKm;
}
