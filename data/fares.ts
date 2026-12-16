/**
 * PLACEHOLDER, replace with real rates.
 *
 * All numbers below are indicative placeholders shaped on the reference data in the brief.
 * The fare estimator, route pages and home teaser all read from this file only.
 *
 * Formula used by /lib/fare.ts:
 *   fare = base fare + (distance km × per-km rate)
 *   round trip = 2 × distance
 * Waiting charge per minute is shown as information only.
 */
import type { VehicleId } from "./fleet";

export type FareTripType = "outstation" | "airport";

export type Rate = {
  /** ₹ flat base fare */
  base: number;
  /** ₹ per km */
  perKm: number;
  /** ₹ per minute of waiting (information only) */
  waitPerMin: number;
};

/** Vehicles the estimator offers (Tempo Traveller and Urbania priced as 12 seater). */
export const estimatorVehicles: VehicleId[] = [
  "hatchback",
  "sedan",
  "ertiga",
  "kia-carens",
  "innova-crysta",
  "tempo-traveller",
  "urbania",
];

// PLACEHOLDER — normalised matrix: vehicle × trip type. Rates rise with vehicle size.
export const rates: Record<VehicleId, Record<FareTripType, Rate>> = {
  hatchback: {
    outstation: { base: 100, perKm: 10, waitPerMin: 1 },
    airport: { base: 150, perKm: 11, waitPerMin: 1 },
  },
  sedan: {
    outstation: { base: 150, perKm: 11, waitPerMin: 1 },
    airport: { base: 200, perKm: 12, waitPerMin: 2 },
  },
  ertiga: {
    outstation: { base: 180, perKm: 13, waitPerMin: 1 },
    airport: { base: 250, perKm: 14, waitPerMin: 2 },
  },
  "kia-carens": {
    outstation: { base: 190, perKm: 14, waitPerMin: 2 },
    airport: { base: 260, perKm: 15, waitPerMin: 2 },
  },
  "innova-crysta": {
    outstation: { base: 250, perKm: 18, waitPerMin: 2 },
    airport: { base: 300, perKm: 19, waitPerMin: 3 },
  },
  "tempo-traveller": {
    outstation: { base: 300, perKm: 24, waitPerMin: 2 },
    airport: { base: 350, perKm: 25, waitPerMin: 3 },
  },
  urbania: {
    outstation: { base: 400, perKm: 30, waitPerMin: 3 },
    airport: { base: 450, perKm: 31, waitPerMin: 3 },
  },
};

export const fareDisclaimer =
  "Indicative fare. Tolls, parking, state permits and night charges may be extra. Final quote on WhatsApp.";

// PLACEHOLDER — approximate road distances (km), keyed by route slug in /data/routes.ts.
export const distancesKm: Record<string, number> = {
  "ludhiana-to-chandigarh": 100,
  "ludhiana-to-zirakpur": 95,
  "ludhiana-to-jalandhar": 60,
  "ludhiana-to-amritsar": 140,
  "ludhiana-to-jammu": 290,
  "ludhiana-to-dharamshala": 230,
  "ludhiana-to-delhi": 310,
  "ludhiana-to-patiala": 110,
  "ludhiana-to-chandigarh-airport": 105,
  "ludhiana-to-amritsar-airport": 150,
  "ludhiana-to-delhi-airport": 335,
  "ludhiana-to-shimla": 215,
  "ludhiana-to-manali": 310,
  "delhi-to-ludhiana": 310,
  "delhi-to-chandigarh": 245,
  "amritsar-to-chandigarh": 230,
  "jalandhar-to-amritsar": 80,
};
