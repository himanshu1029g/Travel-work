import Link from "next/link";
import { ArrowRight, Calculator, Check, Plus } from "lucide-react";
import { getRoute, popularRouteSlugs } from "@/data/routes";
import { getVehicle, type VehicleId } from "@/data/fleet";
import { fareDisclaimer, fareRules, rates } from "@/data/fares";
import { fleet } from "@/data/fleet";
import { estimateFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";
import { ScreenHeading, screenClass } from "./ScreenHeading";

/** Cars shown in the small rate table: every vehicle that has a minimum fare (the regular cars). */
const rateCars: VehicleId[] = fleet.map((v) => v.id).filter((id) => rates[id].minFare !== null);

/** Example fares: the first three popular routes, each with its cheapest fixed fare. */
const examples = popularRouteSlugs.slice(0, 3).flatMap((slug) => {
  const r = getRoute(slug);
  const cheapest = r && Object.entries(r.fares).sort((a, b) => (a[1] ?? 0) - (b[1] ?? 0))[0];
  const v = cheapest ? getVehicle(cheapest[0]) : undefined;
  if (!r || !cheapest || !v) return [];
  const est = estimateFare(v.id, r.distanceKm, { routeFare: r.fares[v.id] });
  return [{ slug, from: r.from, to: r.to, km: r.distanceKm, time: r.time, car: v.name, total: est.total }];
});

/** Highest per-km rate in the table, for the little relative bars. */
const maxPerKm = Math.max(...rateCars.map((id) => rates[id].perKm));

/**
 * Home "screen" 04 (dark): example route fares as "tickets" on the left, and a light rate card
 * (per-km rates + what is included / extra) on the right.
 */
export function FareTeaser() {
  return (
    <section aria-labelledby="fare-title" className="on-dark relative overflow-hidden bg-asphalt text-paper">
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
      <Container className={`relative ${screenClass}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <ScreenHeading
              index="04"
              label="Clear fares"
              id="fare-title"
              tone="dark"
              layout="stack"
              title="Know the fare before you go"
              intro="Fixed one-way fares on popular routes and a simple per-km rate for everything else."
            />

            <ul className="mt-7 space-y-2.5" aria-label="Example one-way fares">
              {examples.map((ex) => (
                <li key={ex.slug} className="reveal">
                  <Link
                    href={`/routes/${ex.slug}/`}
                    className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-asphalt-2 bg-asphalt-2/60 px-5 py-3.5 transition-[border-color,background-color] duration-200 hover:border-sarson/50 hover:bg-asphalt-2"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 font-bold text-paper">
                        {ex.from}
                        <ArrowRight className="size-4 text-sarson transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        {ex.to}
                      </p>
                      <p className="truncate text-sm text-on-dark-muted">
                        {ex.car} · {ex.km} km · {ex.time}
                      </p>
                    </div>
                    {/* ticket perforation */}
                    <span aria-hidden="true" className="h-10 shrink-0 border-l-2 border-dashed border-asphalt-3" />
                    <p className="shrink-0 text-right">
                      <span className="block text-[0.7rem] font-bold uppercase tracking-[0.16em] text-on-dark-muted">One way</span>
                      <span className="signage text-3xl font-extrabold tabular-nums text-sarson">{formatINR(ex.total)}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-on-dark-muted">{fareDisclaimer}</p>
            <Link href="/fare-estimator/" className={buttonClass("primary", "lg", "mt-6")}>
              <Calculator className="size-5" aria-hidden="true" /> Open the fare estimator
            </Link>
          </div>

          {/* Rate card */}
          <div className="reveal rounded-3xl bg-milestone p-6 text-asphalt shadow-[var(--shadow-lift)] sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h3 className="text-2xl font-extrabold">
                Per-km rates <span className="text-ink-muted">· one way</span>
              </h3>
              <span className="rounded-full bg-sign-soft px-3 py-1 text-xs font-bold text-sign">Fuel + driver included</span>
            </div>

            <table className="mt-4 w-full text-left text-sm">
              <caption className="sr-only">Per-km rate and minimum fare by car</caption>
              <thead>
                <tr className="border-b border-paper-2 text-xs uppercase tracking-[0.12em] text-ink-muted">
                  <th scope="col" className="py-2 pr-3 font-bold">Vehicle</th>
                  <th scope="col" className="py-2 pr-3 text-right font-bold">Per km</th>
                  <th scope="col" className="py-2 text-right font-bold">Minimum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-2">
                {rateCars.map((id) => (
                  <tr key={id} className="transition-colors duration-150 hover:bg-sarson-soft/50">
                    <th scope="row" className="py-2.5 pr-3 font-semibold">
                      {getVehicle(id)?.label}
                      <span aria-hidden="true" className="mt-1 block h-1 rounded-full bg-paper-2">
                        <span
                          className="block h-full rounded-full bg-sarson"
                          style={{ width: `${Math.round((rates[id].perKm / maxPerKm) * 100)}%` }}
                        />
                      </span>
                    </th>
                    <td className="py-2.5 pr-3 text-right font-bold tabular-nums">{formatINR(rates[id].perKm)}/km</td>
                    <td className="py-2.5 text-right tabular-nums text-ink-muted">{formatINR(rates[id].minFare ?? 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-5 grid gap-4 border-t border-paper-2 pt-4 text-sm sm:grid-cols-2">
              <div>
                <p className="font-bold">Included</p>
                <ul className="mt-1.5 space-y-1">
                  {fareRules.included.map((t: string) => (
                    <li key={t} className="flex items-start gap-2 text-ink-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-sign" aria-hidden="true" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold">Extra</p>
                <ul className="mt-1.5 space-y-1">
                  {fareRules.extra.slice(0, 3).map((t: string) => (
                    <li key={t} className="flex items-start gap-2 text-ink-muted">
                      <Plus className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden="true" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
