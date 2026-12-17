import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { seatsLabel } from "@/components/ui/FleetCard";

/**
 * Side-by-side comparison of every vehicle: seats, luggage, fuel, AC, per-km rate and minimum fare.
 * A light "rate card" meant to sit on a dark section; scrolls sideways on small screens.
 */
export function FleetCompare({ vehicles }: { vehicles: Vehicle[] }) {
  const maxPerKm = Math.max(...vehicles.map((v) => rates[v.id]?.perKm ?? 0));
  return (
    <div className="reveal overflow-hidden rounded-3xl bg-milestone text-asphalt shadow-[var(--shadow-lift)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <caption className="sr-only">Compare vehicles: seats, luggage, fuel, AC, per-km rate and minimum fare</caption>
          <thead>
            <tr className="border-b border-paper-2 bg-paper/60 text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
              <th scope="col" className="py-3 pl-5 pr-3 font-bold sm:pl-6">Vehicle</th>
              <th scope="col" className="px-3 py-3 font-bold">Seats</th>
              <th scope="col" className="px-3 py-3 font-bold">Luggage</th>
              <th scope="col" className="px-3 py-3 font-bold">Fuel</th>
              <th scope="col" className="px-3 py-3 text-center font-bold">AC</th>
              <th scope="col" className="px-3 py-3 text-right font-bold">Per km</th>
              <th scope="col" className="px-3 py-3 text-right font-bold">Min. fare</th>
              <th scope="col" className="hidden px-3 py-3 font-bold xl:table-cell">Best for</th>
              <th scope="col" className="py-3 pl-3 pr-5 sm:pr-6">
                <span className="sr-only">Book</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-2">
            {vehicles.map((v) => {
              const r = rates[v.id];
              return (
                <tr key={v.id} className="transition-colors duration-150 hover:bg-sarson-soft/50">
                  <th scope="row" className="py-2.5 pl-5 pr-3 sm:pl-6">
                    <a href={`#${v.id}`} className="font-bold underline-offset-4 hover:underline">
                      {v.name}
                    </a>
                    <span className="block text-xs font-medium text-ink-muted">{v.category}</span>
                  </th>
                  <td className="px-3 py-2.5 font-semibold tabular-nums">{seatsLabel(v)}</td>
                  <td className="px-3 py-2.5 text-ink-muted">{v.luggage}</td>
                  <td className="px-3 py-2.5 text-ink-muted">{v.fuel ?? "On request"}</td>
                  <td className="px-3 py-2.5 text-center">
                    {v.ac ? (
                      <>
                        <Check className="mx-auto size-4 text-sign" aria-hidden="true" />
                        <span className="sr-only">Yes</span>
                      </>
                    ) : (
                      <>
                        <Minus className="mx-auto size-4 text-ink-muted" aria-hidden="true" />
                        <span className="sr-only">No</span>
                      </>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span className="font-bold tabular-nums">{formatINR(r.perKm)}</span>
                    <span aria-hidden="true" className="ml-auto mt-1 block h-1 w-16 rounded-full bg-paper-2">
                      <span
                        className="ml-auto block h-full rounded-full bg-sarson"
                        style={{ width: `${Math.round((r.perKm / maxPerKm) * 100)}%` }}
                      />
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-ink-muted">
                    {r.minFare != null ? formatINR(r.minFare) : "By distance"}
                  </td>
                  <td className="hidden max-w-[18rem] px-3 py-2.5 text-xs leading-snug text-ink-muted xl:table-cell">{v.bestFor}</td>
                  <td className="py-2.5 pl-3 pr-5 text-right sm:pr-6">
                    <Link
                      href={`/book/?vehicle=${v.id}`}
                      aria-label={`Book the ${v.name}`}
                      className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-paper-2 px-3 text-xs font-bold text-asphalt transition-colors duration-200 hover:border-asphalt hover:bg-asphalt hover:text-paper"
                    >
                      Book <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
