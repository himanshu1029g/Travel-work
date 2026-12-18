import Link from "next/link";
import { ArrowRight, Check, Plane, Repeat2, MoveRight } from "lucide-react";
import { services, type Service } from "@/data/services";
import { site } from "@/data/site";
import { fleet, type Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { getRoute, popularRouteSlugs, routeHubs, routes, type RouteInfo } from "@/data/routes";
import { lowestRouteFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconByKey } from "@/components/ui/IconByKey";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ScreenHeading, screenClass } from "@/components/sections/ScreenHeading";
import { CTA } from "@/components/sections/CTA";
import { RouteTicket } from "@/components/services/RouteTicket";
import { ServiceExtraCard } from "@/components/services/ServiceExtraCard";
import { ProcessStrip } from "@/components/services/ProcessStrip";

export const metadata = pageMetadata({
  title: "Taxi Services from Ludhiana: Outstation & Airport",
  description:
    "One-way and round-trip outstation taxis, airport transfers, corporate and wedding travel, and Tempo Traveller on rent from Ludhiana. Book on WhatsApp.",
  path: "/services/",
});

/* ---------- data for the blocks, all worked out from /content ---------- */

const home = routeHubs[0] ?? site.address.city;
const outstation = services.find((s) => s.id === "outstation");
const airport = services.find((s) => s.id === "airport");
const extras = services.filter((s) => s !== outstation && s !== airport);

const lowestPerKm = Math.min(...fleet.map((v) => rates[v.id].perKm));

const isRoute = (r: RouteInfo | undefined): r is RouteInfo => r !== undefined;

/** Popular outstation routes for the fare tickets (falls back to any outstation route). */
const outstationRoutes = (() => {
  const popular = popularRouteSlugs.map(getRoute).filter(isRoute).filter((r) => r.fareType === "outstation");
  const list = popular.length ? popular : routes.filter((r) => r.fareType === "outstation");
  return list.slice(0, 5);
})();

/** Lowest fixed one-way fare across all outstation routes. */
const oneWayFrom = (() => {
  const fares = routes
    .filter((r) => r.fareType === "outstation")
    .map(lowestRouteFare)
    .filter((n): n is number => n !== undefined);
  return fares.length ? Math.min(...fares) : undefined;
})();

/** Airport drops from the home city, one per destination. */
const airportRoutes = routes
  .filter((r) => r.fareType === "airport" && r.from === home)
  .filter((r, i, all) => all.findIndex((x) => x.to === r.to) === i)
  .slice(0, 4);

/** Cars we usually send for each extra service (ids that are missing from fleet.json are skipped). */
const suggestedCarIds: Record<string, string[]> = {
  corporate: ["sedan", "innova-crysta", "innova-hycross"],
  wedding: ["innova-crysta", "tempo-traveller", "urbania"],
  group: ["tempo-traveller", "urbania"],
};
const carsFor = (s: Service): Vehicle[] =>
  (suggestedCarIds[s.id] ?? []).map((id) => fleet.find((v) => v.id === id)).filter((v): v is Vehicle => v !== undefined);

/* ---------- page ---------- */

export default function ServicesPage() {
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <>
      <JsonLd
        data={services.map((s) =>
          serviceJsonLd({ name: s.title, description: s.long, path: `/services/#${s.id}`, areaServed: [...site.areaServed] }),
        )}
      />
      <PageHeader
        crumbs={[{ name: "Services", path: "/services/" }]}
        eyebrow="Services"
        title="Highway trips and airport runs, one trusted team"
        intro="Whether it is an early-morning airport drop or a five-day yatra, you get the same clean car, the same polite driver and the same honest fare."
      >
        <nav aria-label="Jump to a service" className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:mt-7 sm:flex-wrap sm:overflow-visible sm:p-0 [&::-webkit-scrollbar]:hidden">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-paper/15 bg-asphalt-2/70 px-3.5 sm:px-4 text-sm font-semibold text-paper transition-colors duration-200 hover:border-sarson hover:text-sarson"
            >
              <IconByKey name={s.icon} className="size-4 text-sarson" /> {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      {/* Outstation: one way vs round trip + popular fares */}
      {outstation && (
        <section id={outstation.id} aria-labelledby={`${outstation.id}-title`} className="scroll-mt-[72px] bg-paper">
          <Container className={screenClass}>
            <ScreenHeading
              index={next()}
              label={outstation.kicker}
              id={`${outstation.id}-title`}
              title={outstation.title}
              intro={outstation.long}
            />

            <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* One way */}
                  <div className="reveal on-dark relative flex flex-col overflow-hidden rounded-3xl bg-asphalt p-5 text-paper shadow-[var(--shadow-lift)] sm:p-6">
                    <span aria-hidden="true" className="absolute -bottom-20 -right-16 size-52 rounded-full bg-sarson/10" />
                    <div className="relative flex items-center justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-2xl bg-sarson text-asphalt">
                        <MoveRight className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-paper/20 px-3 py-1 text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.7rem] lg:tracking-[0.16em]">
                        Most booked
                      </span>
                    </div>
                    <h3 className="relative mt-3.5 text-2xl sm:mt-5 font-extrabold">One way</h3>
                    <p className="relative mt-1.5 text-[0.95rem] text-on-dark-muted">
                      A direct drop between two cities. Popular routes have a fixed fare; anything else is km × the car&apos;s rate.
                    </p>
                    <p className="relative mt-3 leading-tight sm:mt-4">
                      <span className="block text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.65rem] lg:tracking-[0.16em] text-on-dark-muted">Fixed fares from</span>
                      <span className="signage text-4xl font-extrabold tabular-nums text-sarson">
                        {oneWayFrom !== undefined ? formatINR(oneWayFrom) : `${formatINR(lowestPerKm)}/km`}
                      </span>
                    </p>
                    <Link href="/book/?trip=one-way" className={buttonClass("primary", "md", "relative mt-4 sm:mt-5")}>
                      Book one way <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Round trip */}
                  <div className="reveal relative flex flex-col overflow-hidden rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-stone)] sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-2xl bg-sarson-soft text-asphalt">
                        <Repeat2 className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-sign-soft px-3 py-1 text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.7rem] lg:tracking-[0.16em] text-sign">
                        Car stays with you
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-2xl sm:mt-5 font-extrabold">Round trip</h3>
                    <p className="mt-1.5 text-[0.95rem] text-ink-muted">
                      The car and driver wait and bring you back. Billed on total km; multi-day trips add driver allowance and night halt.
                    </p>
                    <p className="mt-3 leading-tight sm:mt-4">
                      <span className="block text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.65rem] lg:tracking-[0.16em] text-ink-muted">Rates from</span>
                      <span className="signage text-4xl font-extrabold tabular-nums text-asphalt">{formatINR(lowestPerKm)}</span>
                      <span className="text-ink-muted">/km</span>
                    </p>
                    <Link href="/book/?trip=round-trip" className={buttonClass("outline", "md", "mt-4 sm:mt-5")}>
                      Book a round trip <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="reveal flex flex-col gap-1.5 rounded-2xl border border-paper-2 bg-milestone/70 px-4 pb-1.5 pt-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                    {outstation.points.map((p) => (
                      <li key={p} className="flex items-center gap-1.5 font-medium">
                        <Check className="size-4 shrink-0 text-sign" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(outstation.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-sign underline-offset-4 hover:underline"
                  >
                    <WhatsAppIcon className="size-5" /> Ask on WhatsApp
                  </a>
                </div>
              </div>

              {/* Popular fares */}
              {outstationRoutes.length > 0 && (
                <div className="reveal flex flex-col rounded-3xl border border-paper-2 bg-paper-2/40 p-3 sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-3 px-1">
                    <h3 className="text-lg font-extrabold">Popular one-way fares</h3>
                    <Link href="/routes/" className="group inline-flex min-h-11 items-center gap-1 text-sm font-bold text-sign">
                      All routes
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <ul className="space-y-2">
                    {outstationRoutes.map((r) => (
                      <li key={r.slug}>
                        <RouteTicket route={r} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 px-1 text-xs text-ink-muted">Cheapest car shown. Toll tax and parking extra.</p>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Airport transfers */}
      {airport && (
        <section
          id={airport.id}
          aria-labelledby={`${airport.id}-title`}
          className="on-dark relative scroll-mt-[72px] overflow-hidden bg-asphalt text-paper"
        >
          <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
          <Plane aria-hidden="true" className="pointer-events-none absolute -right-10 top-10 size-72 -rotate-12 text-asphalt-2 lg:size-96" />
          <Container className={`relative ${screenClass}`}>
            <ScreenHeading
              index={next()}
              label={airport.kicker}
              id={`${airport.id}-title`}
              tone="dark"
              title={airport.title}
              intro={airport.long}
            />

            <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10">
              <div className="reveal">
                <ol className="space-y-3">
                  {[
                    { t: "Send your flight details", d: "Flight number, date and terminal on WhatsApp or the booking form." },
                    { t: "We plan the pickup", d: "Time worked back from your flight, with a buffer for traffic and security." },
                    { t: "Driver details before the trip", d: "Name, phone and car number, so you know who is coming." },
                  ].map((step, i) => (
                    <li key={step.t} className="flex gap-4 rounded-2xl border border-asphalt-2 bg-asphalt-2/50 p-4">
                      <span className="signage grid size-10 shrink-0 place-items-center rounded-t-full rounded-b-md border-2 border-sarson text-lg font-extrabold text-sarson">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold">{step.t}</h3>
                        <p className="mt-0.5 text-sm text-on-dark-muted">{step.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                  {airport.points.map((p) => (
                    <li key={p} className="flex items-center gap-1.5 font-medium text-paper">
                      <Check className="size-4 shrink-0 text-sarson" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
                  <Link href="/book/?trip=airport" className={buttonClass("primary", "md")}>
                    <Plane className="size-4" aria-hidden="true" /> Book an airport transfer
                  </Link>
                  <a href={waLink(airport.waText)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md")}>
                    <WhatsAppIcon className="size-5" /> WhatsApp us
                  </a>
                </div>
              </div>

              {airportRoutes.length > 0 && (
                <div className="reveal rounded-3xl border border-asphalt-2 bg-asphalt/60 p-3 sm:p-5">
                  <h3 className="mb-3 px-1 text-lg font-extrabold">Airport drops from {home}</h3>
                  <ul className="space-y-2">
                    {airportRoutes.map((r) => (
                      <li key={r.slug}>
                        <RouteTicket route={r} tone="dark" />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 px-1 text-xs text-on-dark-muted">
                    Pickups from the airport to {home} are booked the same way. Toll and airport parking extra.
                  </p>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Corporate, wedding, group */}
      {extras.length > 0 && (
        <section aria-labelledby="more-services-title" className="bg-paper">
          <Container className={screenClass}>
            <ScreenHeading
              index={next()}
              label="More services"
              id="more-services-title"
              title="For offices, weddings and big groups"
              intro="Same cars and drivers, planned around your event, with one WhatsApp contact for every car on the job."
              link={{ href: "/fleet/", label: "See the full fleet" }}
            />
            <ul
              className={`mt-5 grid grid-cols-1 items-stretch gap-4 sm:mt-7 md:grid-cols-2 lg:gap-5 ${extras.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
            >
              {extras.map((s, i) => (
                <li
                  key={s.id}
                  id={s.id}
                  className={`reveal flex scroll-mt-24 flex-col [&>article]:flex-1 ${extras.length >= 3 && i === extras.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
                >
                  <ServiceExtraCard service={s} cars={carsFor(s)} featured={i === 1} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ProcessStrip index={next()} />

      <CTA />
    </>
  );
}
