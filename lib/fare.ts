import { rates, type FareTripType } from "@/data/fares";
import type { VehicleId } from "@/data/fleet";

export type FareEstimate = {
  base: number;
  perKm: number;
  waitPerMin: number;
  /** km actually billed (2× for round trip) */
  billedKm: number;
  distanceCharge: number;
  total: number;
};

/** fare = base + (km × per-km). Round trip bills 2× the one-way distance. */
export function estimateFare(
  vehicle: VehicleId,
  tripType: FareTripType,
  oneWayKm: number,
  roundTrip = false,
): FareEstimate {
  const rate = rates[vehicle][tripType];
  const km = Math.max(0, Math.round(oneWayKm));
  const billedKm = roundTrip ? km * 2 : km;
  const distanceCharge = billedKm * rate.perKm;
  return {
    base: rate.base,
    perKm: rate.perKm,
    waitPerMin: rate.waitPerMin,
    billedKm,
    distanceCharge,
    total: rate.base + distanceCharge,
  };
}

/** Lowest per-km rate for a vehicle across trip types ("from ₹X/km"). */
export function fromPerKm(vehicle: VehicleId) {
  return Math.min(...Object.values(rates[vehicle]).map((r) => r.perKm));
}
