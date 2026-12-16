import Link from "next/link";
import { Briefcase, Users } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { fromPerKm } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { buttonClass } from "./Button";

/** `detail` shows the description + "best for" lines (Fleet page); compact on Home. */
export function FleetCard({
  vehicle,
  detail = "compact",
  headingLevel = "h3",
}: {
  vehicle: Vehicle;
  detail?: "compact" | "full";
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const seats = vehicle.seatOptions ? vehicle.seatOptions.join(" / ") : String(vehicle.seats);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <div className="relative overflow-hidden bg-gradient-to-b from-sarson-soft to-milestone px-4 pb-2 pt-6">
        <span className="absolute left-4 top-4 rounded-full bg-asphalt px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-paper">
          {vehicle.category}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain <img> with fixed size, easy to swap for photos */}
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          width={320}
          height={150}
          loading="lazy"
          decoding="async"
          className="relative mx-auto aspect-[32/15] w-full max-w-xs object-contain transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-2"
        />
        {/* road under the car */}
        <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-1 h-1 opacity-40 transition-opacity duration-300 group-hover:opacity-80" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <H className="text-2xl font-extrabold">{vehicle.name}</H>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-muted">
          <li className="inline-flex items-center gap-1.5">
            <Users className="size-4 text-sign" aria-hidden="true" />
            {seats} seats
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Briefcase className="size-4 text-sign" aria-hidden="true" />
            {vehicle.luggage}
          </li>
        </ul>
        {detail === "full" && (
          <>
            <p className="mt-3 text-ink-muted">{vehicle.description}</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">Best for: </span>
              <span className="text-ink-muted">{vehicle.bestFor}</span>
            </p>
          </>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="text-sm text-ink-muted">
            from <span className="signage text-2xl font-extrabold text-asphalt">{formatINR(fromPerKm(vehicle.id))}</span>/km
          </p>
          <Link
            href={`/book/?vehicle=${vehicle.id}`}
            className={buttonClass("dark", "md", "shrink-0")}
            aria-label={`Book the ${vehicle.name}`}
          >
            Book this car
          </Link>
        </div>
      </div>
    </article>
  );
}
