import Link from "next/link";
import { Calculator } from "lucide-react";
import { getRoute } from "@/data/routes";
import { getVehicle, type VehicleId } from "@/data/fleet";
import { fareDisclaimer, rates } from "@/data/fares";
import { estimateFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClass } from "@/components/ui/Button";

const rateCars: VehicleId[] = ["sedan", "ertiga", "innova-crysta", "tempo-traveller"];

const examples: { slug: string; vehicle: VehicleId }[] = [
  { slug: "ludhiana-to-chandigarh", vehicle: "sedan" },
  { slug: "ludhiana-to-amritsar", vehicle: "ertiga" },
  { slug: "ludhiana-to-delhi-airport", vehicle: "innova-crysta" },
];

export function FareTeaser() {
  return (
    <section aria-labelledby="fare-title" className="border-y border-paper-2 bg-milestone py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            id="fare-title"
            eyebrow="Clear fares"
            title="Know the fare before you go"
            intro="Base fare plus a per-km rate, that's it. Try the estimator for your route, then get the exact quote on WhatsApp."
          />
          <ul className="mt-8 space-y-3">
            {examples.map((ex) => {
              const r = getRoute(ex.slug);
              const v = getVehicle(ex.vehicle);
              if (!r || !v) return null;
              const est = estimateFare(ex.vehicle, r.fareType, r.distanceKm);
              return (
                <li key={ex.slug} className="flex items-center justify-between gap-4 rounded-2xl border border-paper-2 bg-paper/60 px-5 py-4">
                  <div>
                    <p className="font-semibold">
                      {r.from} → {r.to}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {v.name} · {r.distanceKm} km · one way
                    </p>
                  </div>
                  <p className="signage shrink-0 text-3xl font-extrabold tabular-nums">{formatINR(est.total)}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-ink-muted">{fareDisclaimer}</p>
          <Link href="/fare-estimator/" className={buttonClass("dark", "lg", "mt-6")}>
            <Calculator className="size-5" aria-hidden="true" /> Open the fare estimator
          </Link>
        </div>

        <div className="reveal">
          <h3 className="text-2xl font-extrabold sm:text-3xl">
            Per-km rates <span className="text-ink-muted">· outstation &amp; airport</span>
          </h3>
          <p className="mt-2 text-ink-muted">
            One-way fares on popular routes, round trips with waiting, and airport runs timed to your flight.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-paper-2">
            <table className="w-full min-w-[22rem] text-left text-sm">
              <caption className="sr-only">Per-km rate for outstation and airport trips by car</caption>
              <thead className="bg-asphalt text-paper">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Vehicle</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Outstation</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Airport</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-2 bg-milestone">
                {rateCars.map((id) => (
                  <tr key={id}>
                    <th scope="row" className="px-4 py-3 font-medium">{getVehicle(id)?.label}</th>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatINR(rates[id].outstation.perKm)}/km</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatINR(rates[id].airport.perKm)}/km</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Placeholder rates. Exact fare confirmed on WhatsApp.</p>
        </div>
      </Container>
    </section>
  );
}
