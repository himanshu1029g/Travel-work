import { fareDisclaimer, rates, estimatorVehicles, rentalIncluded, rentalPlans } from "@/data/fares";
import { getVehicle } from "@/data/fleet";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FareEstimator } from "@/components/fare/FareEstimator";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Taxi Fare Estimator, Ludhiana",
  description:
    "Check an indicative taxi fare from Ludhiana by route and car: base fare plus per-km rate, one way or round trip. Get the exact quote on WhatsApp.",
  path: "/fare-estimator/",
});

export default function FareEstimatorPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fare Estimator", path: "/fare-estimator/" }]}
        eyebrow="Clear fares"
        title="Fare estimator"
        intro="Pick a route and a car to see an indicative fare. The formula is simple: base fare + (distance × per-km rate)."
      />
      <Container className="py-12 sm:py-16">
        <FareEstimator />
      </Container>

      <section aria-labelledby="rate-card" className="border-t border-paper-2 bg-milestone py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="rate-card"
            eyebrow="Rate card"
            title="Per-km rates by car and trip"
            intro="Placeholder rates used by the estimator. Waiting time is charged per minute after a short free window."
          />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-paper-2">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <caption className="sr-only">Base fare, per-km rate and waiting charge for each car and trip type</caption>
              <thead className="bg-asphalt text-paper">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Vehicle</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Local</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Outstation</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Airport</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-2 bg-milestone">
                {estimatorVehicles.map((id) => (
                  <tr key={id}>
                    <th scope="row" className="px-4 py-3 font-semibold">{getVehicle(id)?.label}</th>
                    {(["local", "outstation", "airport"] as const).map((t) => {
                      const r = rates[id][t];
                      return (
                        <td key={t} className="px-4 py-3 text-ink-muted">
                          <span className="font-semibold text-asphalt">{formatINR(r.perKm)}/km</span>
                          <span className="block text-xs">
                            base {formatINR(r.base)} · wait {formatINR(r.waitPerMin)}/min
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-3xl font-extrabold">
            Rental packages, {rentalIncluded.hours} hr / {rentalIncluded.km} km
          </h2>
          <p className="mt-2 text-ink-muted">Every plan includes {rentalIncluded.hours} hours and {rentalIncluded.km} km. Extra km are charged as below.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-paper-2">
            <table className="w-full min-w-[26rem] text-left text-sm">
              <caption className="sr-only">Rental plans</caption>
              <thead className="bg-asphalt text-paper">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Vehicle</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Seating</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Per km (extra)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-2 bg-milestone">
                {rentalPlans.map((p) => (
                  <tr key={`${p.vehicle}-${p.seating}`}>
                    <td className="px-4 py-3 font-medium">{p.vehicle}</td>
                    <td className="px-4 py-3 text-ink-muted">{p.seating}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatINR(p.extraPerKm)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{fareDisclaimer}</p>
        </Container>
      </section>
      <CTA title="Want the exact fare?" text="Send us your route on WhatsApp and we will reply with a confirmed price." />
    </>
  );
}
