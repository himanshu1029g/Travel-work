import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { fleet, fleetNote } from "@/data/fleet";
import { fareRules, rates, sizeRates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FleetCard } from "@/components/ui/FleetCard";
import { FleetExplorer } from "@/components/fleet/FleetExplorer";
import { FleetCompare } from "@/components/fleet/FleetCompare";
import { PhotoCredits } from "@/components/fleet/PhotoCredits";
import { VehiclePhoto } from "@/components/fleet/VehiclePhoto";
import { fleetGroups, groupOf } from "@/components/fleet/groups";
import { ScreenHeading } from "@/components/sections/ScreenHeading";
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
      minSeats: cars.length ? Math.min(...cars.map((v) => v.seats)) : 0,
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

/** One desktop screen under the 72px header, a little tighter than the home sections. */
const screen = "relative flex flex-col justify-center py-12 lg:min-h-[calc(100svh-72px)] lg:py-7";

const seatRange = (g: { minSeats: number; maxSeats: number }) =>
  g.minSeats === g.maxSeats ? `Up to ${g.maxSeats} people` : `${g.minSeats} to ${g.maxSeats} people`;

export default function FleetPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fleet", path: "/fleet/" }]}
        eyebrow="Our fleet"
        title="Cars for two, vans for twenty"
        intro="Every car is cleaned before each trip and comes with a driver who knows Punjab's roads. Pick by seats and luggage; we will suggest one if you are unsure."
      >
        <dl className="mt-7 flex divide-x divide-asphalt-3">
          {[
            { k: "Vehicles", v: String(fleet.length) },
            { k: "Seats", v: `${minSeats} to ${maxSeats}` },
            { k: "Per km, from", v: formatINR(lowestPerKm) },
          ].map((s) => (
            <div key={s.k} className="flex flex-col-reverse px-3.5 first:pl-0 last:pr-0 min-[25rem]:px-5 sm:px-8">
              <dt className="text-sm text-on-dark-muted">{s.k}</dt>
              <dd className="signage whitespace-nowrap text-3xl font-extrabold leading-none text-sarson sm:text-4xl">{s.v}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* 01: all vehicles, filterable */}
      <section aria-labelledby="fleet-list-title" className="overflow-x-clip bg-paper">
        <Container className={screen}>
          <ScreenHeading
            index="01"
            label="The fleet"
            id="fleet-list-title"
            title="Pick by people and bags"
            intro="One-way per-km rates, with fuel and driver allowance included."
          />
          <div className="reveal mt-5">
            <FleetExplorer
              groups={groups.map((g) => ({
                id: g.id,
                label: g.label,
                hint: seatRange(g),
                tile: (
                  <div className="on-dark flex h-full flex-col justify-between gap-6 rounded-3xl bg-asphalt p-6 text-paper lg:p-8">
                    <div>
                      <p className="text-on-dark-muted">Up to</p>
                      <p className="signage text-5xl font-extrabold leading-none text-sarson">{g.maxSeats} people</p>
                      <p className="mt-5 max-w-md text-lg leading-snug">{g.tip}</p>
                    </div>
                    <Link
                      href="/fare-estimator/"
                      className="group inline-flex min-h-11 items-center gap-1.5 self-start font-bold text-sarson underline-offset-4 hover:underline"
                    >
                      Work out a fare
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                ),
              }))}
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
        <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 top-0" />
        <Container className={screen}>
          <ScreenHeading
            index="02"
            label="Compare"
            id="compare-title"
            tone="dark"
            title="Every car, side by side"
            intro={`${fleet.every((v) => v.ac) ? "All our vehicles have AC. " : ""}Toll tax, parking and state permits are always extra.`}
          />
          <div className="mt-5">
            <FleetCompare vehicles={fleet} />
          </div>
          <div className="reveal mt-4 grid grid-cols-1 gap-x-10 gap-y-2 text-sm text-on-dark-muted lg:grid-cols-2">
            {sizeRows.map((row) => (
              <p key={row.id}>
                <span className="font-semibold text-paper">{row.name} by size: </span>
                <span className="lg:whitespace-nowrap">
                  {row.list.map((s, i) => (
                    // the comma stays outside the unbreakable part, so the list can wrap between sizes
                    <Fragment key={s.seats}>
                      {i > 0 && ", "}
                      <span className="whitespace-nowrap">
                        {s.seats} seats <span className="font-bold tabular-nums text-sarson">{formatINR(s.perKm)}/km</span>
                      </span>
                    </Fragment>
                  ))}
                </span>
              </p>
            ))}
            <p>{fleetNote}</p>
          </div>
        </Container>
      </section>

      {/* 03: which car for your group */}
      <section aria-labelledby="guide-title" className="bg-paper">
        <Container className={screen}>
          <ScreenHeading
            index="03"
            label="Not sure?"
            id="guide-title"
            title="Which car fits your group?"
            intro="Count the people, then the suitcases. If you are between two sizes, go one bigger for long highway days."
          />

          <ul className="mt-5 divide-y divide-paper-2 border-y border-paper-2">
            {groups.map((g) => {
              // the group's first (and cheapest) vehicle stands for it
              const lead = g.cars[0];
              return (
                <li
                  key={g.id}
                  className="reveal grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-[12rem_8rem_minmax(0,1fr)_auto] lg:gap-x-8"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <VehiclePhoto src={lead.image} alt="" label={false} />
                  </div>
                  <p className="leading-tight">
                    <span className="block text-sm text-ink-muted">Up to</span>
                    <span className="signage text-5xl font-extrabold leading-none tabular-nums lg:text-6xl">{g.maxSeats}</span>{" "}
                    <span className="text-sm text-ink-muted">people</span>
                  </p>
                  <div className="col-span-full min-w-0 lg:col-span-1">
                    <h3 className="text-xl font-extrabold">{g.label}</h3>
                    <p className="mt-1 max-w-xl text-[0.95rem] leading-snug text-ink-muted">{g.tip}</p>
                    <ul className="mt-1 flex flex-wrap gap-x-5">
                      {g.cars.map((v) => (
                        <li key={v.id}>
                          <a
                            href={`#${v.id}`}
                            className="inline-flex min-h-11 items-center text-sm font-semibold text-sign underline-offset-4 hover:underline lg:min-h-8"
                          >
                            {v.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/book/?vehicle=${lead.id}`}
                    className={buttonClass("dark", "md", "group col-span-full lg:col-span-1 lg:min-w-52")}
                  >
                    Book from {formatINR(g.fromPerKm)}/km <span className="sr-only">({g.label})</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="reveal mt-4 flex flex-col gap-x-8 gap-y-2 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-x-5 gap-y-1.5 sm:flex-row sm:flex-wrap sm:items-center">
              <p className="font-bold text-asphalt">Every fare includes</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {fareRules.included.map((t: string) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="size-4 shrink-0 text-sign" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <p>Extra: {fareRules.extra.slice(0, 3).join("; ").toLowerCase()}.</p>
          </div>
        </Container>
      </section>

      <Container>
        <PhotoCredits vehicles={fleet} />
      </Container>

      <CTA title="Not sure which car fits?" text="Tell us how many people and bags. We will suggest the right car and send the fare." />
    </>
  );
}
