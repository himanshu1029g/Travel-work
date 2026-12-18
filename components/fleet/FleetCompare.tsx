import Link from "next/link";
import type { Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { seatsLabel } from "@/components/ui/FleetCard";
import { VehiclePhoto } from "./VehiclePhoto";

const minFareText = (n: number | null) => (n != null ? formatINR(n) : "By distance");

function Thumb({ vehicle, className }: { vehicle: Vehicle; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg ${className}`}>
      <VehiclePhoto src={vehicle.image} alt="" label={false} />
    </span>
  );
}

/**
 * Side-by-side comparison, cheapest rate first as listed in fleet.json. A table from `md` up;
 * on phones each vehicle is one tappable row, so nothing scrolls sideways.
 */
export function FleetCompare({ vehicles }: { vehicles: Vehicle[] }) {
  // A column where every row says the same thing is noise: only show AC when the cars differ.
  const showAc = !vehicles.every((v) => v.ac);
  return (
    <div className="reveal overflow-hidden rounded-3xl bg-milestone text-asphalt">
      {/* phones */}
      <ul className="divide-y divide-paper-2 md:hidden">
        {vehicles.map((v) => (
          <li key={v.id}>
            <a href={`#${v.id}`} className="flex min-h-16 items-center gap-2.5 px-3 py-2.5 active:bg-sarson-soft min-[25rem]:gap-3">
              <Thumb vehicle={v} className="h-[2.2rem] w-14 min-[25rem]:h-[3.1rem] min-[25rem]:w-20" />
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-tight">{v.name}</span>
                <span className="block text-[0.8rem] leading-snug text-ink-muted">
                  {seatsLabel(v)} seats, {v.luggage.charAt(0).toLowerCase() + v.luggage.slice(1)}
                </span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block whitespace-nowrap font-bold tabular-nums">{formatINR(rates[v.id].perKm)}/km</span>
                <span className="block whitespace-nowrap text-xs text-ink-muted">{rates[v.id].minFare != null ? `Min. ${minFareText(rates[v.id].minFare)}` : "By distance"}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* tablets and up */}
      <table className="hidden w-full text-left text-[0.95rem] md:table">
        <caption className="sr-only">Compare vehicles: seats, luggage, fuel, minimum fare and per-km rate</caption>
        <thead>
          <tr className="border-b-2 border-sarson text-sm text-ink-muted">
            <th scope="col" className="py-2.5 pl-5 pr-3 font-semibold">Vehicle</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">Seats</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">Luggage</th>
            <th scope="col" className="hidden px-3 py-2.5 font-semibold lg:table-cell">Fuel</th>
            {showAc && <th scope="col" className="px-3 py-2.5 font-semibold">AC</th>}
            <th scope="col" className="px-3 py-2.5 text-right font-semibold">Minimum fare</th>
            <th scope="col" className="px-3 py-2.5 text-right font-semibold">Per km</th>
            <th scope="col" className="py-2.5 pl-3 pr-5">
              <span className="sr-only">Book</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-paper-2">
          {vehicles.map((v) => {
            const r = rates[v.id];
            return (
              <tr key={v.id} className="transition-colors duration-150 hover:bg-sarson-soft/50">
                <th scope="row" className="py-1 pl-5 pr-3 font-bold">
                  <a href={`#${v.id}`} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline">
                    <Thumb vehicle={v} className="h-10 w-16" />
                    {v.name}
                  </a>
                </th>
                <td className="whitespace-nowrap px-3 py-1 font-semibold tabular-nums">{seatsLabel(v)}</td>
                <td className="px-3 py-1 text-ink-muted">{v.luggage}</td>
                <td className="hidden px-3 py-1 text-ink-muted lg:table-cell">{v.fuel ?? "Ask us"}</td>
                {showAc && <td className="px-3 py-1 text-ink-muted">{v.ac ? "Yes" : "No"}</td>}
                <td className="px-3 py-1 text-right tabular-nums text-ink-muted">{minFareText(r.minFare)}</td>
                <td className="px-3 py-1 text-right">
                  <span className="signage text-xl font-extrabold tabular-nums">{formatINR(r.perKm)}</span>
                </td>
                <td className="py-1 pl-3 pr-5 text-right">
                  <Link
                    href={`/book/?vehicle=${v.id}`}
                    aria-label={`Book the ${v.name}`}
                    className="inline-flex min-h-11 items-center rounded-lg bg-asphalt px-4 text-sm font-bold text-paper transition-colors duration-200 hover:bg-sarson hover:text-asphalt lg:min-h-10"
                  >
                    Book
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
