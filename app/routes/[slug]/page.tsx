import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Lightbulb, MapPinned, Route as RouteIcon, Users } from "lucide-react";
import { estimatorVehicles, fareDisclaimer } from "@/data/fares";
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

  const fromFare = lowestRouteFare(r) ?? estimateFare(estimatorVehicles[0], r.distanceKm).total;
  const related = r.related.map((s) => getRoute(s)).filter((x) => x !== undefined);
  const bookTrip = r.fareType === "airport" ? "airport" : "one-way";
  const bookHref = `/book/?${new URLSearchParams({ trip: bookTrip, from: r.from, to: r.to }).toString()}`;
  const waText = `Hello ${site.name}, I want to book a cab from ${r.from} to ${r.to}.`;

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: r.h1, description: r.metaDescription, path: `/routes/${r.slug}/`, areaServed: [r.from, r.to.replace(/ \(.*\)$/, "")] }),
          faqJsonLd(r.faqs),
        ]}
      />
      <PageHeader
        crumbs={[
          { name: "Routes", path: "/routes/" },
          { name: `${r.from} to ${r.to}`, path: `/routes/${r.slug}/` },
        ]}
        eyebrow={`${r.from} → ${r.to}`}
        title={r.h1}
        intro={r.intro}
      >
        <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-asphalt-2 p-4">
            <dt className="flex items-center gap-1.5 text-sm text-on-dark-muted">
              <RouteIcon className="size-4 text-sarson" aria-hidden="true" /> Distance
            </dt>
            <dd className="signage mt-1 text-3xl font-extrabold text-paper">{r.distanceKm} km</dd>
          </div>
          <div className="rounded-2xl bg-asphalt-2 p-4">
            <dt className="flex items-center gap-1.5 text-sm text-on-dark-muted">
              <Clock className="size-4 text-sarson" aria-hidden="true" /> Drive time
            </dt>
            <dd className="mt-1 text-lg font-bold leading-tight text-paper">{r.time}</dd>
          </div>
          <div className="col-span-2 rounded-2xl bg-asphalt-2 p-4 sm:col-span-1">
            <dt className="text-sm text-on-dark-muted">One way from</dt>
            <dd className="signage mt-1 text-3xl font-extrabold text-sarson">
              {formatINR(fromFare)}
            </dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={bookHref} className={buttonClass("primary", "lg")}>
            Book {r.from} to {r.to}
          </Link>
          <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
            <WhatsAppIcon className="size-5" /> Ask on WhatsApp
          </a>
        </div>
      </PageHeader>

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-12">
          <section aria-labelledby="fares">
            <h2 id="fares" className="text-3xl font-extrabold sm:text-4xl">
              {r.from} to {r.to} taxi fare
            </h2>
            <p className="mt-2 text-ink-muted">
              One-way fares for about {r.distanceKm} km. For a round trip or a car without a fixed fare, use the fare
              estimator or ask us on WhatsApp.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-paper-2">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <caption className="sr-only">
                  {r.from} to {r.to} one-way fare by vehicle
                </caption>
                <thead className="bg-asphalt text-paper">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Vehicle</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Rate</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">One way</th>
                    <th scope="col" className="px-4 py-3"><span className="sr-only">Book</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper-2 bg-milestone">
                  {estimatorVehicles.map((id) => {
                    const v = getVehicle(id);
                    const fixed = routeFare(r, id);
                    const one = estimateFare(id, r.distanceKm, { routeFare: fixed });
                    return (
                      <tr key={id}>
                        <th scope="row" className="px-4 py-3 font-semibold">{v?.label}</th>
                        <td className="px-4 py-3 text-ink-muted">{formatINR(one.perKm)}/km</td>
                        <td className="px-4 py-3 text-right tabular-nums">
                          {fixed !== undefined ? (
                            <span className="font-bold">{formatINR(fixed)}</span>
                          ) : (
                            <a
                              href={waLink(`Hello ${site.name}, please share the fare for a ${v?.name} from ${r.from} to ${r.to}.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-sign underline underline-offset-4 hover:no-underline"
                            >
                              Ask for quote
                            </a>
                          )}
                        </td>
                        <td className="px-2 py-1.5 text-right">
                          <Link
                            href={`/book/?${new URLSearchParams({ trip: bookTrip, from: r.from, to: r.to, vehicle: id }).toString()}`}
                            className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 font-semibold text-sign hover:bg-sign-soft"
                            aria-label={`Book ${v?.name} from ${r.from} to ${r.to}`}
                          >
                            Book <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-muted">{fareDisclaimer}</p>
            <Link
              href={`/fare-estimator/?route=${r.slug}`}
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline"
            >
              Try different options in the fare estimator <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>

          <section aria-labelledby="road" className="grid gap-5 sm:grid-cols-2">
            <h2 id="road" className="sr-only">
              About the {r.from} to {r.to} road trip
            </h2>
            <div className="rounded-2xl border border-paper-2 bg-milestone p-6">
              <h3 className="flex items-center gap-2 text-2xl font-extrabold">
                <MapPinned className="size-5 text-sign" aria-hidden="true" /> The road
              </h3>
              <p className="mt-2 text-ink-muted">{r.roadNotes}</p>
            </div>
            <div className="rounded-2xl border border-paper-2 bg-milestone p-6">
              <h3 className="flex items-center gap-2 text-2xl font-extrabold">
                <Users className="size-5 text-sign" aria-hidden="true" /> Who it suits
              </h3>
              <p className="mt-2 text-ink-muted">{r.suits}</p>
            </div>
          </section>

          <section aria-labelledby="tips">
            <h2 id="tips" className="text-3xl font-extrabold">Travel tips</h2>
            <ul className="mt-5 space-y-3">
              {r.tips.map((t) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-sarson-soft/70 p-4">
                  <Lightbulb className="mt-0.5 size-5 shrink-0 text-sarson-deep" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="route-faq">
            <h2 id="route-faq" className="text-3xl font-extrabold">
              {r.from} to {r.to}: questions
            </h2>
            <div className="mt-5">
              <Accordion items={r.faqs} />
            </div>
          </section>
        </div>

        <aside aria-labelledby="related" className="lg:sticky lg:top-28 lg:self-start">
          <PhotoOrPlaceholder
            src={r.image}
            alt={r.imageAlt || `${r.to}, the destination of this trip`}
            label={`Photo of ${r.to} coming soon`}
            icon="place"
            className="mb-6"
          />
          <div className="on-dark rounded-3xl bg-asphalt p-6 text-paper">
            <h2 className="text-2xl font-extrabold">Book this route</h2>
            <p className="mt-1 text-on-dark-muted">
              {r.from} → {r.to}, any car, any time. We confirm on WhatsApp.
            </p>
            <Link href={bookHref} className={buttonClass("primary", "md", "mt-5 w-full")}>
              Open booking form
            </Link>
            <Link href="/fleet/" className={buttonClass("outline-light", "md", "mt-3 w-full")}>
              Compare cars
            </Link>
          </div>
          <h2 id="related" className="mt-10 text-2xl font-extrabold">
            Related routes
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-1">
            {related.slice(0, 2).map((x) => (
              <li key={x.slug}>
                <RouteCard route={x} />
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-1">
            {related.slice(2).map((x) => (
              <li key={x.slug}>
                <Link href={`/routes/${x.slug}/`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-sign hover:underline underline-offset-4">
                  {x.from} to {x.to} taxi <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </>
  );
}
