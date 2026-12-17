import Link from "next/link";
import { ArrowRight, Briefcase, Snowflake, Users } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { fromPerKm } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { ImagePlaceholder } from "./ImagePlaceholder";

/** Seats as shown on cards and tables: "4" or "12 / 16 / 20". */
export const seatsLabel = (v: Pick<Vehicle, "seats" | "seatOptions">) =>
  v.seatOptions ? v.seatOptions.join(" / ") : String(v.seats);

/**
 * Vehicle card: illustration on a soft "stage", seats + luggage, per-km rate and a Book button.
 * `detail="full"` adds the "best for" line (used where there is no comparison table nearby).
 */
export function FleetCard({
  vehicle,
  detail = "compact",
  headingLevel = "h3",
  className = "",
}: {
  vehicle: Vehicle;
  detail?: "compact" | "full";
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  const rate = rates[vehicle.id];
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-sarson/60 hover:shadow-[var(--shadow-lift)] ${className}`}
    >
      {/* stage */}
      <div className="relative flex h-[8.5rem] items-end justify-center overflow-hidden bg-gradient-to-b from-sarson-soft to-milestone px-5 pb-2 pt-10">
        <span className="absolute left-3.5 top-3.5 rounded-full bg-asphalt px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-paper">
          {vehicle.category}
        </span>
        {vehicle.ac && (
          <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-paper-2 bg-milestone/80 px-2 py-0.5 text-[0.7rem] font-bold text-asphalt">
            <Snowflake className="size-3 text-sign" aria-hidden="true" /> AC
          </span>
        )}
        {vehicle.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export: plain <img> with fixed size, easy to swap for photos
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            width={320}
            height={150}
            loading="lazy"
            decoding="async"
            className="relative h-full w-auto max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-2"
          />
        ) : (
          <ImagePlaceholder
            label="Photo coming soon"
            description={vehicle.imageAlt}
            aspect="32 / 15"
            icon="car"
            className="relative h-full w-auto! gap-1! rounded-xl! p-1!"
          />
        )}
        {/* road under the car */}
        <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-1 h-1 opacity-40 transition-opacity duration-300 group-hover:opacity-80" />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <H className="text-xl font-extrabold leading-tight">{vehicle.name}</H>
        {vehicle.fuel && <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{vehicle.fuel}</p>}

        <dl className="mt-3 mb-4 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 text-sm">
          <dt className="flex items-center">
            <Users className="size-4 text-sign" aria-hidden="true" />
            <span className="sr-only">Seats</span>
          </dt>
          <dd className="font-semibold">{seatsLabel(vehicle)} seats</dd>
          <dt className="flex items-start pt-0.5">
            <Briefcase className="size-4 text-sign" aria-hidden="true" />
            <span className="sr-only">Luggage</span>
          </dt>
          <dd className="text-ink-muted">{vehicle.luggage}</dd>
        </dl>

        {detail === "full" && (
          <p className="-mt-1 mb-4 text-sm text-ink-muted">
            <span className="font-semibold text-asphalt">Best for: </span>
            {vehicle.bestFor}
          </p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-paper-2 pt-3.5">
          <p className="leading-tight">
            <span className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-muted">From</span>
            <span className="signage text-2xl font-extrabold tabular-nums text-asphalt">{formatINR(fromPerKm(vehicle.id))}</span>
            <span className="text-sm text-ink-muted">/km</span>
            {rate?.minFare != null && (
              <span className="block text-xs text-ink-muted">Min. fare {formatINR(rate.minFare)}</span>
            )}
          </p>
          <Link
            href={`/book/?vehicle=${vehicle.id}`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-asphalt px-4 text-sm font-semibold text-paper transition-[background-color,transform] duration-200 hover:bg-asphalt-2 active:scale-[.97]"
            aria-label={`Book the ${vehicle.name}`}
          >
            Book this car
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
