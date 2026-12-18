import { rates, sizeRates } from "@/data/fares";
import { fleet, getVehicle, type Vehicle, type VehicleId } from "@/data/fleet";
import type { RouteInfo } from "@/data/routes";
import { estimateFare, type FareEstimate } from "@/lib/fare";
import type { TripType } from "@/lib/whatsapp";

/** Only the route fields the booking form needs, so the full route copy is not sent to the browser. */
export type BookingRoute = Pick<RouteInfo, "slug" | "from" | "to" | "distanceKm" | "fares">;

/** Value of the "you choose for me" option in the car picker. */
export const SUGGEST = "suggest";
const SUGGEST_TEXT = "Not sure, please suggest";

type Sizes = Pick<Vehicle, "seats" | "seatOptions">;

export const sizesOf = (v: Sizes) => v.seatOptions ?? [v.seats];

export const maxSeats = (v: Sizes) => Math.max(...sizesOf(v));

/** "4" or "12–20" */
export function seatRange(v: Sizes) {
  const min = Math.min(...sizesOf(v));
  const max = maxSeats(v);
  return min === max ? String(min) : `${min}–${max}`;
}

/** People to seat: "12+" counts as at least 12, "" as 0. */
export const passengerCount = (passengers: string) => Number.parseInt(passengers, 10) || 0;

/** Smallest size of this vehicle that seats `people`, else its standard size. */
export const bestSize = (v: Vehicle, people: number) =>
  sizesOf(v)
    .filter((s) => s >= people)
    .sort((a, b) => a - b)[0] ?? v.seats;

/** The vehicle line sent on WhatsApp, e.g. "Sedan (4 seats)" or "Tempo Traveller (16 seats)". */
export function vehicleText(id: string, seats: number) {
  if (id === SUGGEST) return SUGGEST_TEXT;
  const v = getVehicle(id);
  if (!v) return "";
  return v.seatOptions ? `${v.name} (${seats} seats)` : v.label;
}

/** The main rate belongs to the sizes named in the label, e.g. "Innova Crysta (6 to 7 seats)". */
function mainRateCovers(id: VehicleId, seats: number) {
  const v = getVehicle(id);
  return !!v && (seats === v.seats || new RegExp(`\\b${seats}\\b`).test(v.label));
}

/** ₹/km for a size of a vehicle; undefined when no rate is published for that size. */
export function perKmFor(id: VehicleId, seats: number) {
  const sized = sizeRates[id]?.find((s) => s.seats === seats)?.perKm;
  return sized ?? (mainRateCovers(id, seats) ? rates[id].perKm : undefined);
}

/** Best car for the group: a bigger size of the same car first, else the smallest (then cheapest) that fits. */
export function suggestFit(people: number, current: Vehicle): { id: VehicleId; seats: number } | undefined {
  if (maxSeats(current) >= people) return { id: current.id, seats: bestSize(current, people) };
  return fleet
    .filter((v) => maxSeats(v) >= people)
    .map((v) => ({ id: v.id, seats: bestSize(v, people) }))
    .sort((a, b) => a.seats - b.seats || rates[a.id].perKm - rates[b.id].perKm)[0];
}

const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/ railway station$/, "");

/** Names a typed place can match on: the whole text, or the city after the last comma ("Model Town, Ludhiana"). */
function placeKeys(place: string) {
  const whole = clean(place);
  const city = clean(place.split(",").pop() ?? "");
  // Airports have their own fares, so "IGI Airport, Delhi" must not be quoted as plain Delhi.
  return city === whole || whole.includes("airport") ? [whole] : [whole, city];
}

/** The listed route for a from/to pair, in that direction only. */
export function findRoute(routes: BookingRoute[], from: string, to: string) {
  if (!from.trim() || !to.trim()) return undefined;
  const fromKeys = placeKeys(from);
  const toKeys = placeKeys(to);
  return routes.find((r) => fromKeys.includes(clean(r.from)) && toKeys.includes(clean(r.to)));
}

/** Estimate on a listed route, worked out as on the fare estimator. Undefined when there is no published basis. */
export function estimateTrip(
  route: BookingRoute | undefined,
  id: VehicleId,
  seats: number,
  trip: TripType,
): FareEstimate | undefined {
  if (!route || !mainRateCovers(id, seats)) return undefined;
  return estimateFare(id, route.distanceKm, { roundTrip: trip === "round-trip", routeFare: route.fares[id] });
}
