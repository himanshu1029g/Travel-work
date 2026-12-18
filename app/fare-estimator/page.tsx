import { CheckCircle2, CircleDollarSign, Info } from "lucide-react";
import { estimatorVehicles, fareDisclaimer, fareRules, rates, sizeRates } from "@/data/fares";
import { getVehicle } from "@/data/fleet";
import { popularRouteSlugs, routes } from "@/data/routes";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FareEstimator, type EstimatorRoute } from "@/components/fare/FareEstimator";
import { CTA } from "@/components/sections/CTA";
import { ScreenHeading } from "@/components/sections/ScreenHeading";

export const metadata = pageMetadata({
  title: "Taxi Fare Estimator, Ludhiana",
  description:
    "Check the taxi fare from Ludhiana by route and car: fixed one-way fares on popular routes, per-km rates for everything else. Get the exact quote on WhatsApp.",
  path: "/fare-estimator/",
});

const estimatorRoutes: EstimatorRoute[] = routes.map(({ slug, from, to, hub, distanceKm, time, fareType, fares }) => ({
  slug,
  from,
  to,
  hub,
  distanceKm,
  time,
  fareType,
  fares,
}));

const ruleLists = [
  { title: "Included in the fare", items: fareRules.included, Icon: CheckCircle2, tone: "text-sign" },
  { title: "Paid extra", items: fareRules.extra, Icon: CircleDollarSign, tone: "text-asphalt" },
  { title: "Good to know", items: fareRules.notes, Icon: Info, tone: "text-ink-muted" },
];

/** One row per car (or per size, for vehicles with several seat sizes). */
const rateRows = estimatorVehicles.flatMap((id) => {
  const r = rates[id];
  const v = getVehicle(id);
  const sizes = sizeRates[id];
  const base = { minFare: r.minFare, waitPerMin: r.waitPerMin, category: v?.category ?? "" };
  return sizes?.length
    ? sizes.map((s) => ({ ...base, key: `${id}-${s.seats}`, label: `${v?.name} (${s.seats} seats)`, perKm: s.perKm }))
    : [{ ...base, key: id, label: v?.label ?? id, perKm: r.perKm }];
});

const maxPerKm = Math.max(...rateRows.map((r) => r.perKm));

export default function FareEstimatorPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fare estimator", path: "/fare-estimator/" }]}
        eyebrow="Clear fares"
        title="Fare estimator"
        intro="Search your route and pick a car to see the fare instantly. Popular routes have a fixed one-way fare; everything else uses the car's per-km rate."
      />

      <section aria-label="Fare calculator" className="pb-14 sm:pb-20">
        <Container className="relative z-10 -mt-8">
          <FareEstimator
            routes={estimatorRoutes}
            popular={popularRouteSlugs}
            defaultRoute={popularRouteSlugs[0] ?? routes[0].slug}
          />
        </Container>
      </section>

      <section aria-labelledby="rate-card" className="border-y border-paper-2 bg-milestone py-16 lg:py-20">
        <Container>
          <ScreenHeading
            index="01"
            label="Rate card"
            id="rate-card"
            title="Per-km rates and minimum fares"
            intro="One-way rates per car. Waiting time is charged per minute after a short free window."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8">
            <div className="reveal overflow-hidden rounded-3xl border border-paper-2 bg-paper/50 shadow-[var(--shadow-stone)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <caption className="sr-only">Per-km rate, minimum fare and waiting charge for each car</caption>
                  <thead>
                    <tr className="border-b border-paper-2 bg-asphalt text-xs uppercase tracking-[0.12em] text-paper">
                      <th scope="col" className="px-5 py-3.5 font-bold">Vehicle</th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">Per km</th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">Minimum</th>
                      <th scope="col" className="px-5 py-3.5 text-right font-bold">Waiting</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-paper-2 bg-milestone">
                    {rateRows.map((row) => (
                      <tr key={row.key} className="transition-colors duration-150 hover:bg-sarson-soft/40">
                        <th scope="row" className="px-5 py-3 font-semibold">
                          <span className="flex items-baseline justify-between gap-3">
                            {row.label}
                            <span className="hidden text-xs font-medium text-ink-muted sm:inline">{row.category}</span>
                          </span>
                          <span aria-hidden="true" className="mt-1.5 block h-1 rounded-full bg-paper-2">
                            <span
                              className="block h-full rounded-full bg-sarson"
                              style={{ width: `${Math.round((row.perKm / maxPerKm) * 100)}%` }}
                            />
                          </span>
                        </th>
                        <td className="px-4 py-3 text-right font-bold tabular-nums">{formatINR(row.perKm)}/km</td>
                        <td className="px-4 py-3 text-right tabular-nums text-ink-muted">
                          {row.minFare !== null ? formatINR(row.minFare) : "By distance"}
                        </td>
                        <td className="px-5 py-3 text-right tabular-nums text-ink-muted">{formatINR(row.waitPerMin)}/min</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-paper-2 px-5 py-3.5 text-sm text-ink-muted">{fareDisclaimer}</p>
            </div>

            <div className="grid content-start gap-4">
              {ruleLists.map(({ title, items, Icon, tone }) => (
                <div key={title} className="reveal rounded-3xl border border-paper-2 bg-paper/50 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2.5 text-xl font-extrabold">
                    <span className="grid size-9 place-items-center rounded-xl bg-milestone shadow-[var(--shadow-stone)]">
                      <Icon className={`size-5 ${tone}`} aria-hidden="true" />
                    </span>
                    {title}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {items.map((t: string) => (
                      <li key={t} className="flex gap-2.5 text-ink-muted">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-sarson" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTA title="Want the exact fare?" text="Send us your route on WhatsApp and we will reply with a confirmed price." />
    </>
  );
}
