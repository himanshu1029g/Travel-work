import Link from "next/link";
import { ArrowRight, BadgeIndianRupee, CalendarX2, Phone, ShieldCheck, Wallet } from "lucide-react";
import { howItWorks } from "@/data/content";
import { getPlaceSuggestions } from "@/data/places";
import { routes } from "@/data/routes";
import { site } from "@/data/site";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { telLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookingForm } from "@/components/booking/BookingForm";
import type { BookingRoute } from "@/components/booking/bookingData";

export const metadata = pageMetadata({
  title: "Book a Cab in Ludhiana on WhatsApp",
  description:
    "Book a taxi in Ludhiana in under a minute. Fill in pickup, drop, date and car, then send it on WhatsApp. One-way, round-trip and airport cabs, 24x7.",
  path: "/book/",
});

const bookingRoutes: BookingRoute[] = routes.map(({ slug, from, to, distanceKm, fares }) => ({
  slug,
  from,
  to,
  distanceKm,
  fares,
}));

/** The form covers the first steps of "How it works" (home.json); the last two are what happens after sending. */
const nextSteps = [
  { title: "Tap Send", text: "WhatsApp opens with your trip details already typed. You just tap Send." },
  ...howItWorks.slice(-2),
];

/** Same facts as the answers in content/faqs.json. */
const assurances = [
  {
    icon: BadgeIndianRupee,
    title: "Final fare first",
    text: "We confirm the final fare on WhatsApp before the trip. Tolls, parking and permits are extra.",
  },
  {
    icon: Wallet,
    title: "Cash, UPI or bank transfer",
    text: "Outstation trips may need a small UPI advance. The rest is paid at the end of the trip.",
  },
  {
    icon: CalendarX2,
    title: "Plans can change",
    text: "Cancel free of charge if you tell us well before the pickup time.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing stored",
    text: "This form does not save your details. It only prepares a WhatsApp message.",
  },
];

export default function BookPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Taxi booking in Ludhiana",
          description: "Book outstation and airport taxis from Ludhiana on WhatsApp.",
          path: "/book/",
          areaServed: [...site.areaServed],
        })}
      />
      <PageHeader
        crumbs={[{ name: "Book a ride", path: "/book/" }]}
        title="Book your cab on WhatsApp"
        intro="Fill in your trip and send it on WhatsApp. We reply with the fare and driver details."
      />

      <Container className="relative z-10 -mt-8 pb-14 sm:pb-20">
        <BookingForm placeSuggestions={getPlaceSuggestions()} routes={bookingRoutes} />
      </Container>

      <section aria-labelledby="what-next" className="border-t border-paper-2 bg-milestone py-14 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <div className="reveal">
              <h2 id="what-next" className="text-3xl font-extrabold sm:text-4xl">
                What happens next
              </h2>
              <div className="relative mt-7">
                {/* lane line joining the steps */}
                <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-[1.2rem] hidden opacity-70 sm:block" />
                <ol className="relative grid gap-6 sm:grid-cols-3">
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="flex gap-4 sm:block">
                      <span
                        aria-hidden="true"
                        className="signage grid size-11 shrink-0 place-items-center rounded-full bg-asphalt text-xl font-extrabold text-sarson ring-8 ring-milestone"
                      >
                        {i + 1}
                      </span>
                      <div className="sm:mt-4">
                        <h3 className="text-xl font-extrabold">{s.title}</h3>
                        <p className="mt-1 text-ink-muted">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="reveal flex flex-col justify-center rounded-3xl bg-sarson p-6 text-asphalt">
              <h2 className="text-2xl font-extrabold">Prefer to talk?</h2>
              <p className="mt-1">Call us any time, day or night.</p>
              <a
                href={telLink}
                className="mt-3 inline-flex min-h-12 items-center gap-2 self-start text-xl font-bold underline-offset-4 hover:underline"
              >
                <Phone className="size-5" aria-hidden="true" /> {site.phone.display}
              </a>
            </div>
          </div>

          <ul className="reveal mt-10 grid gap-x-8 gap-y-6 border-t border-paper-2 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {assurances.map((a) => (
              <li key={a.title}>
                <a.icon className="size-6 text-sign" aria-hidden="true" />
                <h3 className="mt-2 text-base font-bold [font-family:var(--font-sans)] [font-stretch:100%]">{a.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{a.text}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/faq/"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-sign underline-offset-4 hover:underline"
          >
            More booking questions
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>
    </>
  );
}
