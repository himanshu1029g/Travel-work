import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calculator, Check, Clock, MapPinned, Plus, Route as RouteIcon, Users } from "lucide-react";
import { estimatorVehicles, fareDisclaimer, fareRules, rates } from "@/data/fares";
import { getVehicle } from "@/data/fleet";
import { getRoute, routes } from "@/data/routes";
import { estimateFare, lowestRouteFare, routeFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import { site } from "@/data/site";
import { PhotoOrPlaceholder } from "@/components/ui/ImagePlaceholder";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { RouteCard } from "@/components/ui/RouteCard";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ScreenHeading } from "@/components/sections/ScreenHeading";
import { RouteLine } from "@/components/routes/RouteLine";
import { toSummary } from "@/components/routes/summary";

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/routes/[slug]">) {
  const { slug } = await params;
  const r = getRoute(slug);
  if (!r) return {};
  return pageMetadata({ title: r.metaTitle, description: r.metaDescription, path: `/routes/${r.slug}/`, absoluteTitle: true });
}

export default async function RoutePage({ params }: PageProps<"/routes/[slug]">) {
  const { slug } = await params;
  const r = getRoute(slug);
  if (!r) notFound();

  const lowest = lowestRouteFare(r);
  const fromFare = lowest ?? estimateFare(estimatorVehicles[0], r.distanceKm).total;
  const related = r.related.map((s) => getRoute(s)).filter((x) => x !== undefined);
  const bookTrip = r.fareType === "airport" ? "airport" : "one-way";
  const bookUrl = (vehicle?: string) =>
    `/book/?${new URLSearchParams({ trip: bookTrip, from: r.from, to: r.to, ...(vehicle ? { vehicle } : {}) }).toString()}`;
  const waText = `Hello ${site.name}, I want to book a cab from ${r.from} to ${r.to}.`;
  const time = r.time.replace(/^about\s+/i, "");

  const cars = estimatorVehicles.map((id) => getVehicle(id)).filter((v) => v !== undefined);
  const priced = cars.flatMap((v) => {
    const fare = routeFare(r, v.id);
    return fare === undefined ? [] : [{ v, fare }];
  });
  const quoted = cars.filter((v) => routeFare(r, v.id) === undefined);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: r.h1,
            description: r.metaDescription,
            path: `/routes/${r.slug}/`,
            serviceType: r.fareType === "airport" ? "Airport taxi" : "Outstation taxi",
            areaServed: [r.from, r.to],
            offers: priced.map(({ v, fare }) => ({ name: `${v.name}, one way, ${r.from} to ${r.to}`, price: fare })),
          }),
          faqJsonLd(r.faqs),
        ]}
      />
      <PageHeader
        crumbs={[
          { name: "Routes", path: "/routes/" },
          { name: `${r.from} to ${r.to}`, path: `/routes/${r.slug}/` },
        ]}
        eyebrow={r.fareType === "airport" ? "Airport taxi" : "Outstation taxi"}
        title={r.h1}
        intro={r.intro}
        aside={
          /* Boarding-pass style summary: route, facts, fare, book */
          <div className="rounded-3xl bg-milestone p-5 text-asphalt shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:p-6 [&_:focus-visible]:outline-sign">
            <p className="signage flex items-baseline justify-between gap-4 text-xl font-extrabold leading-tight">
              <span>{r.from}</span>
              <span className="sr-only">to</span>
              <span className="text-right">{r.to}</span>
            </p>
            <RouteLine className="mt-2" />
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
                  <RouteIcon className="size-4 text-sign" aria-hidden="true" /> Distance
                </dt>
                <dd className="text-lg font-bold tabular-nums">{r.distanceKm} km</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
                  <Clock className="size-4 text-sign" aria-hidden="true" /> Drive time
                </dt>
                <dd className="text-lg font-bold leading-snug">{time}</dd>
              </div>
              <div className="col-span-2 flex items-end justify-between gap-4 border-t-2 border-dashed border-paper-2 pt-4">
                <dt className="text-sm leading-snug text-ink-muted">{lowest !== undefined ? "One way from" : "One way, estimated from"}</dt>
                <dd className="signage text-[2.6rem] font-extrabold leading-none tabular-nums">{formatINR(fromFare)}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link href={bookUrl()} className={buttonClass("primary", "md", "w-full")}>
                Book this route <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md", "w-full")}>
                <WhatsAppIcon className="size-5" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        }
      />

      {/* ---------- 01 fares ---------- */}
      <section aria-labelledby="fares" className="py-12 sm:py-14">
        <Container>
          <ScreenHeading
            index="01"
            label="Fare per car"
            id="fares"
            title={`${r.from} to ${r.to} taxi fare`}
            intro={`One-way fares for about ${r.distanceKm} km. Pick a car to book it.`}
          />
          <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            {priced.length > 0 && (
              <div className="reveal overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] lg:self-start">
                <table className="w-full text-left">
                  <caption className="sr-only">
                    {r.from} to {r.to} one-way fare by vehicle
                  </caption>
                  <thead className="bg-asphalt text-sm text-paper">
                    <tr>
                      <th scope="col" className="py-3 pl-4 pr-2 font-semibold sm:pl-6">Car</th>
                      <th scope="col" className="hidden px-2 py-3 font-semibold md:table-cell">Luggage</th>
                      <th scope="col" className="hidden px-2 py-3 text-right font-semibold sm:table-cell">Extra km</th>
                      <th scope="col" className="px-2 py-3 text-right font-semibold">One way</th>
                      <th scope="col" className="py-3 pl-2 pr-3 sm:pr-4">
                        <span className="sr-only">Book</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-paper-2">
                    {priced.map(({ v, fare }) => (
                      <tr key={v.id} className="transition-colors duration-150 hover:bg-sarson-soft/60">
                        <th scope="row" className="py-2.5 pl-4 pr-2 font-bold leading-tight sm:pl-6">
                          {v.name}
                          <span className="mt-0.5 block text-sm font-normal text-ink-muted">
                            {v.seatOptions && v.seatOptions.length > 1
                              ? `${v.seatOptions[0]} to ${v.seatOptions[v.seatOptions.length - 1]} seats`
                              : `${v.seats} seats`}
                          </span>
                        </th>
                        <td className="hidden px-2 py-2.5 text-sm text-ink-muted md:table-cell">{v.luggage}</td>
                        <td className="hidden px-2 py-2.5 text-right text-sm tabular-nums text-ink-muted sm:table-cell">
                          {formatINR(rates[v.id].perKm)}/km
                        </td>
                        <td className="px-2 py-2.5 text-right">
                          <span className="signage block text-2xl font-extrabold leading-none tabular-nums">{formatINR(fare)}</span>
                          {fare === lowest && <span className="mt-1 block whitespace-nowrap text-xs font-bold leading-none text-sign">Lowest fare</span>}
                        </td>
                        <td className="py-2.5 pl-2 pr-3 text-right sm:pr-4">
                          <Link
                            href={bookUrl(v.id)}
                            aria-label={`Book ${v.name} from ${r.from} to ${r.to}`}
                            className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold transition-colors duration-200 sm:px-4 ${
                              fare === lowest
                                ? "bg-sarson text-asphalt hover:bg-[#ffc21a]"
                                : "border-[1.5px] border-asphalt text-asphalt hover:bg-asphalt hover:text-paper"
                            }`}
                          >
                            Book
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-col gap-4">
              {quoted.length > 0 && (
                <div className="reveal rounded-3xl border border-paper-2 bg-milestone p-5">
                  <h3 className="text-xl font-extrabold">{priced.length > 0 ? "Other cars, on request" : "Fares on request"}</h3>
                  <ul className="mt-2 divide-y divide-paper-2">
                    {quoted.map((v) => (
                      <li key={v.id} className="flex min-h-12 items-center justify-between gap-3">
                        <Link href={bookUrl(v.id)} aria-label={`Book ${v.name} from ${r.from} to ${r.to}`} className="min-w-0 py-2.5 font-semibold underline-offset-4 hover:underline">
                          {v.name}
                        </Link>
                        <a
                          href={waLink(`Hello ${site.name}, please share the fare for a ${v.name} from ${r.from} to ${r.to}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ask for the ${v.name} fare from ${r.from} to ${r.to} on WhatsApp`}
                          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold text-sign underline-offset-4 hover:underline"
                        >
                          <WhatsAppIcon className="size-4" /> Ask for fare
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="reveal rounded-3xl bg-paper-2/60 p-5">
                <h3 className="text-xl font-extrabold">What the fare covers</h3>
                <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-snug">
                  {fareRules.included.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-sign" strokeWidth={3} aria-hidden="true" />
                      <span>
                        <span className="sr-only">Included: </span>
                        {x}
                      </span>
                    </li>
                  ))}
                  {fareRules.extra.map((x) => (
                    <li key={x} className="flex gap-2 text-ink-muted">
                      <Plus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="sr-only">Extra: </span>
                        {x}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-x-8 gap-y-2 lg:flex-row lg:items-start lg:justify-between">
            <p className="max-w-3xl text-sm text-ink-muted">{fareDisclaimer}</p>
            <Link
              href={`/fare-estimator/?route=${r.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-sign underline-offset-4 hover:underline"
            >
              <Calculator className="size-4" aria-hidden="true" /> Work out a round trip
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------- 02 the drive ---------- */}
      <section aria-labelledby="road" className="on-dark relative overflow-hidden bg-asphalt py-14 text-paper sm:py-16">
        <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 top-0 opacity-80" />
        <Container>
          <ScreenHeading tone="dark" index="02" label="The drive" id="road" title={`On the road to ${r.to}`} />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-7">
              {r.image && <PhotoOrPlaceholder src={r.image} alt={r.imageAlt} aspect="16 / 9" />}
              <div className="reveal">
                <h3 className="flex items-center gap-2.5 text-2xl font-extrabold">
                  <MapPinned className="size-5 text-sarson" aria-hidden="true" /> The road
                </h3>
                <p className="mt-2 text-[1.05rem] text-on-dark-muted">{r.roadNotes}</p>
              </div>
              <div className="reveal border-t border-asphalt-3 pt-7">
                <h3 className="flex items-center gap-2.5 text-2xl font-extrabold">
                  <Users className="size-5 text-sarson" aria-hidden="true" /> Who it suits
                </h3>
                <p className="mt-2 text-[1.05rem] text-on-dark-muted">{r.suits}</p>
              </div>
            </div>
            <div>
              <h3 className="reveal text-2xl font-extrabold">Before you go</h3>
              <ul className="mt-4 space-y-3">
                {r.tips.map((t) => (
                  <li key={t} className="reveal flex gap-4 rounded-2xl bg-asphalt-2 p-4 sm:p-5">
                    <span aria-hidden="true" className="mt-1 h-auto w-1.5 shrink-0 self-stretch rounded-full bg-sarson" />
                    <span className="text-paper">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- 03 questions + 04 related ---------- */}
      <Container className={`grid grid-cols-1 gap-12 py-12 sm:py-16 lg:gap-14 ${related.length > 0 ? "lg:grid-cols-2" : ""}`}>
        <section aria-labelledby="route-faq">
          <ScreenHeading layout="stack" index="03" label="Questions" id="route-faq" title={`${r.from} to ${r.to}: questions`} />
          <div className="reveal mt-6">
            <Accordion items={r.faqs} />
          </div>
          <Link href="/faq/" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
            More answers <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related">
            <ScreenHeading layout="stack" index="04" label="Related routes" id="related" title="People also book" />
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              {related.map((x) => (
                <li key={x.slug} className="reveal sm:min-h-40">
                  <RouteCard route={toSummary(x)} />
                </li>
              ))}
            </ul>
            <Link href="/routes/" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
              All {routes.length} routes <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
        )}
      </Container>

      {/* ---------- booking strip ---------- */}
      <section aria-labelledby="book-route" className="bg-sarson">
        <Container className="flex flex-col gap-5 py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="book-route" className="text-3xl font-extrabold text-asphalt sm:text-4xl">
              Book {r.from} to {r.to}
            </h2>
            <p className="mt-1.5 text-asphalt/85">Any car, any time. We confirm the fare and driver on WhatsApp.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={bookUrl()} className={buttonClass("dark", "lg")}>
              Open booking form <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link href="/fleet/" className={buttonClass("outline", "lg")}>
              Compare cars
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
