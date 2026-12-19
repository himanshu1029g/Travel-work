"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, Car, Check, MessageCircleQuestion, TriangleAlert, Users } from "lucide-react";
import { fleet, getVehicle, type Vehicle } from "@/data/fleet";
import { formatINR } from "@/lib/format";
import type { TripType } from "@/lib/whatsapp";
import {
  SUGGEST,
  bestSize,
  estimateTrip,
  maxSeats,
  passengerCount,
  perKmFor,
  seatRange,
  sizesOf,
  suggestFit,
  vehicleText,
  type BookingRoute,
} from "./bookingData";

const focusRing =
  "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign";

/** Car choice as radio cards, plus a seat-size choice and a warning when the group does not fit. */
export function CarPicker({
  value,
  seats,
  passengers,
  route,
  trip,
  error,
  onChange,
}: {
  /** Vehicle id, SUGGEST, or "" */
  value: string;
  seats: number;
  passengers: string;
  route?: BookingRoute;
  trip: TripType;
  error?: string;
  onChange: (id: string, seats: number) => void;
}) {
  const people = passengerCount(passengers);
  const car = getVehicle(value);
  const describedBy = error ? "vehicle-error" : undefined;

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Vehicle</legend>
      {/* On phones the cards are taller than the screen, so the message shows where the page scrolls to. */}
      {error && (
        <p aria-hidden="true" className="mb-2 flex items-start gap-1.5 text-sm font-medium text-danger sm:hidden">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {fleet.map((v, i) => {
          const checked = value === v.id;
          const size = checked ? seats : bestSize(v, people);
          const tooSmall = people > maxSeats(v);
          const perKm = perKmFor(v.id, size);
          const est = estimateTrip(route, v.id, size, trip);
          return (
            <div
              key={v.id}
              // an odd last card spans two columns, so the row has no empty slot
              className={`relative min-w-0 ${i === fleet.length - 1 && i % 2 === 0 ? "col-span-2" : ""}`}
            >
              <input
                type="radio"
                id={`vehicle-${v.id}`}
                name="vehicle"
                value={v.id}
                checked={checked}
                onChange={() => onChange(v.id, bestSize(v, people))}
                aria-describedby={describedBy}
                className="peer sr-only"
              />
              <label
                htmlFor={`vehicle-${v.id}`}
                className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border-[1.5px] transition-[border-color,background-color,box-shadow] duration-150 ${focusRing} ${
                  checked
                    ? "border-asphalt bg-sarson-soft shadow-[0_8px_20px_-12px_rgb(23_25_30/0.6)]"
                    : `${error ? "border-danger/50" : "border-paper-2"} bg-milestone hover:border-asphalt-3/50`
                }`}
              >
                <span className="relative block h-20 shrink-0 overflow-hidden bg-gradient-to-b from-sarson-soft to-paper">
                  <CarImage key={v.image} src={v.image} />
                  {checked && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-asphalt text-sarson"
                    >
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                  )}
                  {tooSmall && (
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-milestone px-2 py-0.5 text-xs font-bold text-danger max-sm:left-1 max-sm:rounded-md max-sm:px-1.5 max-sm:leading-tight">
                      Too small for {passengers}
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2 text-asphalt sm:px-3">
                  <span className="text-sm font-bold leading-tight">{v.label.replace(/\s*\(.*\)\s*$/, "")}</span>
                  <span className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Users className="size-3.5 shrink-0" aria-hidden="true" />
                      {seatRange(v)} seats
                    </span>
                    {perKm !== undefined && (
                      <span className="font-semibold tabular-nums text-asphalt">{formatINR(perKm)}/km</span>
                    )}
                  </span>
                  {est && (
                    <span className="mt-1 text-xs font-bold tabular-nums text-sign">Est. {formatINR(est.total)}</span>
                  )}
                </span>
              </label>
            </div>
          );
        })}

        <div className="relative col-span-full">
          <input
            type="radio"
            id={`vehicle-${SUGGEST}`}
            name="vehicle"
            value={SUGGEST}
            checked={value === SUGGEST}
            onChange={() => onChange(SUGGEST, 0)}
            aria-describedby={describedBy}
            className="peer sr-only"
          />
          <label
            htmlFor={`vehicle-${SUGGEST}`}
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-[1.5px] px-3 py-2 text-sm font-semibold text-asphalt transition-[border-color,background-color] duration-150 ${focusRing} ${
              value === SUGGEST
                ? "border-asphalt bg-sarson-soft"
                : "border-dashed border-asphalt-3/30 hover:border-asphalt-3/60"
            }`}
          >
            <MessageCircleQuestion className="size-4 shrink-0 text-sign" aria-hidden="true" />
            Not sure, please suggest
            {value === SUGGEST && <Check className="ml-auto size-4 shrink-0" strokeWidth={3} aria-hidden="true" />}
          </label>
        </div>
      </div>

      {error && (
        <p id="vehicle-error" className="mt-2 hidden items-start gap-1.5 text-sm font-medium text-danger sm:flex">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      {car?.seatOptions && <SizePicker car={car} seats={seats} onChange={(s) => onChange(car.id, s)} />}

      <div aria-live="polite">
        {car && people > 0 && <FitNotice car={car} seats={seats} passengers={passengers} onChange={onChange} />}
      </div>

      <p className="mt-2 text-xs text-ink-muted">
        Photos show the model; your car may differ.{" "}
        <a href="/fleet/#photo-credits" target="_blank" className="underline underline-offset-2 hover:text-asphalt">
          Photo credits
        </a>
      </p>
    </fieldset>
  );
}

/**
 * Drawings (.svg) are shown whole; photos fill the frame whatever their proportions.
 * A missing or broken image falls back to a car icon. Decorative: the card text names the car.
 */
function CarImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span className="grid size-full place-items-center" aria-hidden="true">
        <Car className="size-9 text-asphalt-3/60" strokeWidth={1.5} />
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: plain <img>, easy to swap for photos
    <img
      // An image can fail before hydration, when onError is not attached yet.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      src={src}
      alt=""
      width={320}
      height={160}
      decoding="async"
      onError={() => setFailed(true)}
      className={`size-full ${/\.svg($|\?)/i.test(src) ? "object-contain px-3 pb-1 pt-3" : "object-cover object-center"}`}
    />
  );
}

/** Seat-size pills for vehicles that come in more than one size. */
function SizePicker({ car, seats, onChange }: { car: Vehicle; seats: number; onChange: (seats: number) => void }) {
  return (
    <fieldset className="mt-3 min-w-0">
      <legend className="sr-only">{car.name} size</legend>
      <div className="flex flex-wrap items-center gap-1.5">
        <span aria-hidden="true" className="mr-1.5 text-sm font-semibold">
          {car.name} size
        </span>
        {sizesOf(car).map((s) => (
          <div key={s} className="relative">
            <input
              type="radio"
              id={`vehicle-size-${s}`}
              name="vehicleSize"
              value={s}
              checked={seats === s}
              onChange={() => onChange(s)}
              className="peer sr-only"
            />
            <label
              htmlFor={`vehicle-size-${s}`}
              className={`flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] px-4 text-sm font-semibold transition-colors duration-150 ${focusRing} ${
                seats === s
                  ? "border-asphalt bg-asphalt text-paper"
                  : "border-paper-2 bg-milestone text-asphalt hover:border-asphalt-3/50"
              }`}
            >
              {s} seats
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function FitNotice({
  car,
  seats,
  passengers,
  onChange,
}: {
  car: Vehicle;
  seats: number;
  passengers: string;
  onChange: (id: string, seats: number) => void;
}) {
  const people = passengerCount(passengers);
  if (people <= seats) {
    // "12+" can be any number from 12 up, so the smallest van may not be enough.
    if (!passengers.endsWith("+") || people < seats) return null;
    return (
      <p className="mt-3 rounded-xl bg-paper px-3.5 py-2.5 text-sm text-asphalt">
        This one seats {seats}. If there are more than {seats} of you, pick a bigger size and write the exact number in the notes.
      </p>
    );
  }
  const fit = suggestFit(people, car);
  return (
    <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-sarson-deep/50 bg-sarson-soft p-3.5 text-sm text-asphalt sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-start gap-2">
        <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>
            This car seats {seats}, but there are {passengers} of you.
          </strong>{" "}
          {fit
            ? `${vehicleText(fit.id, fit.seats)} is the closest fit.`
            : "Send the booking and we will suggest cars for your group."}
        </span>
      </p>
      {fit && (
        <button
          type="button"
          onClick={() => {
            onChange(fit.id, fit.seats);
            // This notice goes away, so keep keyboard focus on the new choice.
            document.getElementById(`vehicle-${fit.id}`)?.focus({ preventScroll: true });
          }}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-asphalt px-4 font-semibold text-paper transition-colors duration-150 hover:bg-asphalt-2"
        >
          Switch car
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
