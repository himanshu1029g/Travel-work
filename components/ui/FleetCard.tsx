import Link from "next/link";
import { ArrowRight, Luggage, Users } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { fromPerKm } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { VehiclePhoto } from "@/components/fleet/VehiclePhoto";

/** Seats as shown on cards and tables: "4" or "12 / 16 / 20". */
export const seatsLabel = (v: Pick<Vehicle, "seats" | "seatOptions">) =>
  v.seatOptions ? v.seatOptions.join(" / ") : String(v.seats);

/**
 * Photo-led vehicle card: photo, name and per-km rate on one line, seats and bags, what it suits,
 * then the minimum fare and a Book button.
 */
export function FleetCard({
  vehicle,
  headingLevel = "h3",
  className = "",
}: {
  vehicle: Vehicle;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  const rate = rates[vehicle.id];
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] transition-[box-shadow,border-color] duration-200 hover:border-sarson hover:shadow-[var(--shadow-lift)] ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <VehiclePhoto
          src={vehicle.image}
          alt={vehicle.imageAlt}
          className="transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-0 left-0 rounded-tr-xl bg-asphalt px-3 py-1 text-xs font-semibold text-paper">
          {vehicle.category}
        </span>
      </div>
      {/* painted lane edge under the photo */}
      <div aria-hidden="true" className="h-1 bg-sarson" />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <H className="min-w-0 pt-1 text-[1.35rem] font-extrabold leading-tight">{vehicle.name}</H>
          <p className="shrink-0 whitespace-nowrap leading-tight">
            <span className="signage text-[1.7rem] font-extrabold tabular-nums">{formatINR(fromPerKm(vehicle.id))}</span>
            <span className="text-sm text-ink-muted">/km</span>
          </p>
        </div>

        <dl className="mt-2 space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <dt>
              <Users className="size-4 text-sign" aria-hidden="true" />
              <span className="sr-only">Seats</span>
            </dt>
            <dd className="font-semibold">{seatsLabel(vehicle)} seats</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>
              <Luggage className="size-4 text-sign" aria-hidden="true" />
              <span className="sr-only">Luggage</span>
            </dt>
            <dd>{vehicle.luggage}</dd>
          </div>
        </dl>
        <p className="mb-3 mt-2 text-sm leading-snug text-ink-muted">{vehicle.bestFor}</p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-paper-2 pt-3 sm:gap-3">
          <p className="text-sm leading-tight text-ink-muted">
            {rate?.minFare != null ? (
              <>
                Minimum fare <span className="block font-bold tabular-nums text-asphalt">{formatINR(rate.minFare)}</span>
              </>
            ) : (
              <>
                Fare <span className="block font-bold text-asphalt">By distance</span>
              </>
            )}
          </p>
          <Link
            href={`/book/?vehicle=${vehicle.id}`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-asphalt px-3 text-sm font-semibold text-paper transition-[background-color,color,transform] duration-200 hover:bg-sarson hover:text-asphalt active:scale-[.97] sm:px-4"
            aria-label={`Book the ${vehicle.name}`}
          >
            Book this car
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
