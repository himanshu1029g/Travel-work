/**
 * Rates are edited in /content/fares.json, fixed route fares in /content/routes.json
 * (see /content/README.md). The fare estimator, route pages and home teaser read only from here.
 *
 * How a fare is worked out (/lib/fare.ts):
 *   - If the route has a fixed one-way fare for the car in routes.json, that is the fare.
 *   - Otherwise: distance km × per-km rate, but never below the car's minimum fare.
 *   - Round trip = 2 × distance.
 * Waiting charge per minute is shown as information only.
 */
import json from "@/content/fares.json";
import { check, isNum, isObj, isPositive, isText, isTextList } from "@/lib/validate";
import { vehicleIds, type VehicleId } from "./fleet";

const FILE = "fares.json";

export type FareTripType = "outstation" | "airport";

export type Rate = {
  /** ₹ per km (one way) */
  perKm: number;
  /** ₹ lowest fare for a short trip, or null if there is none */
  minFare: number | null;
  /** ₹ per minute of waiting (information only) */
  waitPerMin: number;
};

export type SizeRate = { seats: number; perKm: number };

const raw: unknown = json;
check(isObj(raw), FILE, "file", "must be a JSON object");
check(isTextList(raw.estimatorVehicles), FILE, "estimatorVehicles", "must be a list of vehicle ids");
for (const id of raw.estimatorVehicles) check(vehicleIds.has(id), FILE, "estimatorVehicles", `"${id}" is not a vehicle id in fleet.json`);
check(isObj(raw.rates), FILE, "rates", "must be an object keyed by vehicle id");
for (const id of vehicleIds) check(id in raw.rates, FILE, "rates", `no rate for vehicle "${id}" (from fleet.json)`);
for (const [id, r] of Object.entries(raw.rates)) {
  const at = `rates.${id}`;
  check(vehicleIds.has(id), FILE, at, `"${id}" is not a vehicle id in fleet.json`);
  check(isObj(r), FILE, at, 'must look like { "perKm": 12, "minFare": 1500, "waitPerMin": 1 }');
  check(isPositive(r.perKm), FILE, `${at}.perKm`, "must be a number above 0");
  check(r.minFare === null || isPositive(r.minFare), FILE, `${at}.minFare`, "must be a number above 0, or null");
  check(isNum(r.waitPerMin) && r.waitPerMin >= 0, FILE, `${at}.waitPerMin`, "must be a number (0 or more)");
}
check(isObj(raw.sizeRates), FILE, "sizeRates", "must be an object (can be {})");
for (const [id, list] of Object.entries(raw.sizeRates)) {
  check(vehicleIds.has(id), FILE, `sizeRates.${id}`, `"${id}" is not a vehicle id in fleet.json`);
  check(
    Array.isArray(list) && list.every((s) => isObj(s) && isPositive(s.seats) && isPositive(s.perKm)),
    FILE,
    `sizeRates.${id}`,
    'must be a list like [{ "seats": 12, "perKm": 26 }]',
  );
}
check(isText(raw.disclaimer), FILE, "disclaimer", "must be non-empty text");
check(isObj(raw.rules), FILE, "rules", "is missing");
for (const k of ["included", "extra", "notes"]) check(isTextList(raw.rules[k]), FILE, `rules.${k}`, "must be a list of text lines");

/** Vehicles the estimator and route fare tables offer, in this order. */
export const estimatorVehicles: VehicleId[] = json.estimatorVehicles;

export const rates = json.rates as Record<VehicleId, Rate>;

/** Per-km rate by size, for vehicles that come in several sizes (e.g. Tempo Traveller). */
export const sizeRates = json.sizeRates as Record<VehicleId, SizeRate[]>;

export const fareDisclaimer = json.disclaimer;

export const fareRules = json.rules;
