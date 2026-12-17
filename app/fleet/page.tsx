import Link from "next/link";
import { ArrowRight, Check, Users } from "lucide-react";
import { fleet, fleetNote } from "@/data/fleet";
import { fareRules, rates, sizeRates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FleetCard } from "@/components/ui/FleetCard";
import { FleetExplorer } from "@/components/fleet/FleetExplorer";
import { FleetCompare } from "@/components/fleet/FleetCompare";
import { fleetGroups, groupOf } from "@/components/fleet/groups";
import { ScreenHeading, screenClass } from "@/components/sections/ScreenHeading";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Our Fleet: Sedan, Ertiga, Innova, Tempo Traveller",
  description: `Choose your cab in Ludhiana: ${fleet.map((v) => v.name).join(", ")}. Seats, luggage and per-km rates.`,
  path: "/fleet/",
});

const maxSeatsOf = (ids: readonly { seats: number; seatOptions?: number[] }[]) =>
  Math.max(...ids.map((v) => Math.max(v.seats, ...(v.seatOptions ?? []))));

const lowestPerKm = Math.min(...fleet.map((v) => rates[v.id].perKm));
const minSeats = Math.min(...fleet.map((v) => v.seats));
const maxSeats = maxSeatsOf(fleet);

/** Groups that actually have vehicles, with their cars, seat range and starting rate. */
const groups = fleetGroups
  .map((g) => {
    const cars = fleet.filter((v) => groupOf(v) === g.id);
    return {
      ...g,
      cars,
      maxSeats: cars.length ? maxSeatsOf(cars) : 0,
      fromPerKm: cars.length ? Math.min(...cars.map((v) => rates[v.id].perKm)) : 0,
    };
  })
  .filter((g) => g.cars.length > 0);

/** Size-wise rates for multi-size vehicles (e.g. Tempo Traveller 12 / 16 / 20 seats). */
const sizeRows = Object.entries(sizeRates).flatMap(([id, list]) => {
  const v = fleet.find((x) => x.id === id);
  return v ? [{ id, name: v.name, list }] : [];
});

export default function FleetPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fleet", path: "/fleet/" }]}
        eyebrow="Our fleet"
        title="Cars for two, vans for twenty"
        intro="Every car is cleaned before each trip and comes with a driver who knows Punjab's roads. Pick by seats and luggage; we will suggest one if you are unsure."
      >
        <dl className="mt-7 flex flex-wrap gap-2.5">
          {[
            { k: "Vehicles", v: String(fleet.length) },
            { k: "Seats", v: `${minSeats} to ${maxSeats}` },
            { k: "From", v: `${formatINR(lowestPerKm)}/km` },
          ].map((s) => (
            <div key={s.k} className="flex items-baseline gap-2 rounded-full border border-paper/15 bg-asphalt-2/70 px-4 py-2">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-on-dark-muted">{s.k}</dt>
              <dd className="signage text-lg font-extrabold text-sarson">{s.v}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* 01: all vehicles, filterable */}
      <section aria-labelledby="fleet-list-title" className="bg-paper">
        <Container className="flex flex-col justify-center py-12 lg:min-h-[calc(100svh-72px)] lg:py-10">
          <div className="reveal mb-6 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-sign">
                <span className="signage text-base tracking-normal">01</span>
                <span aria-hidden="true" className="inline-block h-0.5 w-8 rounded-full bg-sarson" />
                The fleet
              </p>
              <h2 id="fleet-list-title" className="text-balance text-3xl font-extrabold leading-[1.05] sm:text-[2.4rem]">
                Pick by people and bags
              </h2>
            </div>
            <p className="max-w-md text-ink-muted">One-way per-km rates with fuel and driver allowance included. Tap a group to narrow it down.</p>
          </div>
          <div className="reveal">
            <FleetExplorer
              groups={groups.map((g) => ({ id: g.id, label: g.label, hint: String(g.cars.length) }))}
              items={fleet.map((v) => ({
                id: v.id,
                group: groupOf(v),
                node: <FleetCard vehicle={v} headingLevel="h3" />,
              }))}
            />
          </div>
        </Container>
      </section>

      {/* 02: comparison table */}
      <section aria-labelledby="compare-title" className="on-dark relative overflow-hidden bg-asphalt text-paper">
        <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
        <Container className={`relative ${screenClass}`}>
          <ScreenHeading
            index="02"
            label="Compare"
            id="compare-title"
            tone="dark"
            title="Every car, side by side"
            intro="Seats, luggage space and rates in one table. Toll tax, parking and state permits are always extra."
          />
          <div className="mt-7">
            <FleetCompare vehicles={fleet} />
          </div>
          <div className="reveal mt-4 flex flex-col gap-3 text-sm lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            {sizeRows.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Rates by van size">
                {sizeRows.flatMap((row) =>
                  row.list.map((s) => (
                    <li key={`${row.id}-${s.seats}`} className="rounded-full border border-asphalt-3 px-3 py-1.5 text-on-dark-muted">
                      {row.name} {s.seats} seats{" "}
                      <span className="font-bold tabular-nums text-sarson">{formatINR(s.perKm)}/km</span>
                    </li>
                  )),
                )}
              </ul>
            )}
            <p className="max-w-xl text-on-dark-muted lg:text-right">{fleetNote}</p>
          </div>
        </Container>
      </section>

      {/* 03: which car for your group */}
      <section aria-labelledby="guide-title" className="bg-paper">
        <Container className={screenClass}>
          <ScreenHeading
            index="03"
            label="Not sure?"
            id="guide-title"
            title="Which car fits your group?"
            intro="Count the people, then the suitcases. If you are between two sizes, go one bigger for long highway days."
            link={{ href: "/fare-estimator/", label: "Check a fare" }}
          />

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {groups.map((g, i) => (
              <li key={g.id} className="reveal">
                <div
                  className={`flex h-full flex-col rounded-3xl p-6 ${
                    i === 1
                      ? "on-dark bg-asphalt text-paper shadow-[var(--shadow-lift)]"
                      : "border border-paper-2 bg-milestone shadow-[var(--shadow-stone)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.16em] ${i === 1 ? "text-sarson" : "text-sign"}`}>{g.label}</p>
                      <p className="mt-1 flex items-baseline gap-2">
                        <span className="signage text-5xl font-extrabold leading-none tabular-nums">{g.maxSeats}</span>
                        <span className={i === 1 ? "text-on-dark-muted" : "text-ink-muted"}>people, max</span>
                      </p>
                    </div>
                    <span
                      className={`grid size-12 place-items-center rounded-2xl ${i === 1 ? "bg-sarson text-asphalt" : "bg-sarson-soft text-asphalt"}`}
                    >
                      <Users className="size-6" aria-hidden="true" />
                    </span>
                  </div>
                  <p className={`mt-4 text-[0.95rem] ${i === 1 ? "text-on-dark-muted" : "text-ink-muted"}`}>{g.tip}</p>
                  <ul className={`mt-4 divide-y border-y ${i === 1 ? "divide-asphalt-2 border-asphalt-2" : "divide-paper-2 border-paper-2"}`}>
                    {g.cars.map((v) => (
                      <li key={v.id}>
                        <a
                          href={`#${v.id}`}
                          className={`group flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-semibold ${
                            i === 1 ? "hover:text-sarson" : "hover:text-sign"
                          }`}
                        >
                          {v.name}
                          <span className={`tabular-nums ${i === 1 ? "text-on-dark-muted" : "text-ink-muted"}`}>
                            {formatINR(rates[v.id].perKm)}/km
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/book/?vehicle=${g.cars[0].id}`}
                    className={`group mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 font-bold ${
                      i === 1 ? "text-sarson" : "text-sign"
                    }`}
                  >
                    Book from {formatINR(g.fromPerKm)}/km
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div className="reveal mt-6 flex flex-col gap-3 rounded-2xl border border-paper-2 bg-milestone/70 px-5 py-4 text-sm md:flex-row md:items-center md:gap-6">
            <p className="shrink-0 font-bold">Every fare includes</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {fareRules.included.map((t: string) => (
                <li key={t} className="flex items-center gap-1.5 text-ink-muted">
                  <Check className="size-4 shrink-0 text-sign" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-muted md:ml-auto md:max-w-sm md:text-right">
              Extra: {fareRules.extra.slice(0, 3).join(", ").toLowerCase()}
            </p>
          </div>
        </Container>
      </section>

      <CTA title="Not sure which car fits?" text="Tell us how many people and bags. We will suggest the right car and send the fare." />
    </>
  );
}
