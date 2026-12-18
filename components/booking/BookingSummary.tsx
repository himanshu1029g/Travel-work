"use client";

import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import { fareDisclaimer } from "@/data/fares";
import type { FareEstimate } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { prettyDate, prettyTime, tripTypeLabel, type TripType } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { isValidISODate, isValidTime } from "./fields";
import type { BookingRoute } from "./bookingData";

function estimateBasis(est: FareEstimate, route: BookingRoute, trip: TripType) {
  const roundTrip = trip === "round-trip";
  if (est.basis === "route") {
    return roundTrip ? "Based on the fixed fare for this route" : `Fixed one-way fare, ${route.from} to ${route.to}`;
  }
  if (est.basis === "minimum") return "Minimum fare for this car";
  return `${est.billedKm} km${roundTrip ? " both ways" : ""} × ${formatINR(est.perKm)}/km`;
}

/** Live "ticket" beside the form (below it on small screens), with the submit button. */
export function BookingSummary({
  trip,
  pickup,
  drop,
  date,
  time,
  car,
  passengers,
  route,
  estimate,
  perKm,
  errorCount,
  sent,
}: {
  trip: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  /** Vehicle text as it will be sent, or "" */
  car: string;
  passengers: string;
  route?: BookingRoute;
  estimate?: FareEstimate;
  perKm?: number;
  errorCount: number;
  sent: boolean;
}) {
  const when = [isValidISODate(date) ? prettyDate(date) : "", isValidTime(time) ? prettyTime(time) : ""]
    .filter(Boolean)
    .join(", ");

  let noEstimate = "We send you the exact fare before the trip.";
  if (!route && !(pickup.trim() && drop.trim())) {
    noEstimate = "Add pickup, drop and car to see an estimate on our listed routes.";
  } else if (route && !car) {
    noEstimate = "Pick a car to see the estimate for this route.";
  } else if (perKm !== undefined) {
    noEstimate = `No listed fare for this trip. This car runs at ${formatINR(perKm)}/km.`;
  }

  return (
    <aside
      aria-labelledby="booking-summary"
      className="on-dark relative overflow-hidden rounded-3xl bg-asphalt p-5 text-paper shadow-[0_30px_60px_-34px_rgb(23_25_30/0.8)] lg:sticky lg:top-20"
    >
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0 opacity-60" />

      <div className="flex items-center justify-between gap-3">
        <h2
          id="booking-summary"
          className="text-xs font-bold uppercase tracking-[0.18em] text-sarson [font-family:var(--font-sans)] [font-stretch:100%]"
        >
          Your ride
        </h2>
        <span className="rounded-full border border-asphalt-3 px-2.5 py-0.5 text-xs font-semibold text-on-dark-muted">
          {tripTypeLabel(trip)}
        </span>
      </div>

      <div className="relative mt-3">
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[0.5625rem] top-4 border-l-2 border-dashed border-asphalt-3"
        />
        <dl className="relative space-y-2">
          <Stop label="From" value={pickup} placeholder="Pickup place">
            <span className="block size-3 rounded-full border-2 border-sarson" />
          </Stop>
          <Stop label="To" value={drop} placeholder="Drop place">
            <MapPin className="size-5 fill-sarson text-asphalt" />
          </Stop>
        </dl>
      </div>

      {/* ticket perforation */}
      <div aria-hidden="true" className="relative -mx-5 my-3.5">
        <span className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-paper" />
        <span className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-paper" />
        <div className="mx-5 border-t-2 border-dashed border-asphalt-3" />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm lg:grid-cols-1 lg:gap-y-1.5">
        <Row label="When" value={when} />
        <Row label="Passengers" value={passengers} />
        <Row label="Car" value={car} wide />
      </dl>

      <div className="mt-3.5 rounded-2xl bg-asphalt-2/80 px-4 py-3" aria-live="polite" aria-atomic="true">
        {estimate && route ? (
          <>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-on-dark-muted">Estimated fare</p>
            <p className="signage mt-1 text-4xl font-extrabold leading-none tabular-nums text-sarson">
              {formatINR(estimate.total)}
            </p>
            <p className="mt-1 text-xs text-on-dark-muted">{estimateBasis(estimate, route, trip)}</p>
          </>
        ) : (
          <>
            <p className="font-semibold">Fare confirmed on WhatsApp</p>
            <p className="mt-0.5 text-xs text-on-dark-muted">{noEstimate}</p>
          </>
        )}
      </div>

      {errorCount > 0 && (
        <p role="alert" className="mt-3 rounded-xl bg-milestone px-3.5 py-2.5 text-sm font-semibold text-danger">
          Please fix {errorCount === 1 ? "1 field" : `${errorCount} fields`} marked in red.
        </p>
      )}

      {/* Not full width on tablets, where the floating call buttons sit at the right edge. */}
      <button
        type="submit"
        className={buttonClass("whatsapp", "md", "mt-3.5 w-full shadow-[0_8px_20px_-8px_rgb(37_211_102/0.7)] md:max-lg:w-auto")}
      >
        <WhatsAppIcon className="size-5" />
        Send booking on WhatsApp
      </button>
      <p id="booking-note" className="mt-2.5 text-sm text-on-dark-muted">
        WhatsApp will open with your message ready. Just tap Send.
      </p>
      <p role="status" aria-live="polite" className="text-sm font-semibold text-sarson">
        {sent ? "WhatsApp opened with your message ready. Tap Send there to complete the booking." : ""}
      </p>
      {estimate && (
        <p className="mt-2.5 border-t border-asphalt-2 pt-2.5 text-xs leading-relaxed text-on-dark-muted">
          {fareDisclaimer}
          {trip === "round-trip" && " Multi-day trips add a daily driver allowance and night halt charges."}
        </p>
      )}
    </aside>
  );
}

function Stop({
  label,
  value,
  placeholder,
  children,
}: {
  label: string;
  value: string;
  placeholder: string;
  children: ReactNode;
}) {
  const filled = value.trim();
  return (
    <div className="flex items-center gap-3">
      <dt className="grid w-5 shrink-0 place-items-center bg-asphalt py-0.5">
        <span aria-hidden="true">{children}</span>
        <span className="sr-only">{label}</span>
      </dt>
      <dd className={`min-w-0 break-words text-lg font-bold lg:truncate leading-snug ${filled ? "text-paper" : "text-on-dark-muted"}`}>
        {filled || placeholder}
      </dd>
    </div>
  );
}

function Row({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div
      className={`min-w-0 lg:flex lg:items-baseline lg:justify-between lg:gap-4 ${wide ? "col-span-2 lg:col-span-1" : ""}`}
    >
      <dt className="shrink-0 text-on-dark-muted">{label}</dt>
      <dd className={`min-w-0 break-words lg:text-right ${value ? "font-semibold text-paper" : "text-on-dark-muted"}`}>
        {value || "Not added yet"}
      </dd>
    </div>
  );
}
