import { Clock, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";
import { getPlaceSuggestions } from "@/data/places";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { telLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata = pageMetadata({
  title: "Book a Cab in Ludhiana on WhatsApp",
  description:
    "Book a taxi in Ludhiana in under a minute. Fill pickup, drop, date and car, then send it on WhatsApp. One-way, round-trip outstation and airport cabs, 24x7.",
  path: "/book/",
});

const assurances = [
  { icon: MessageCircle, title: "Reply in minutes", text: "We confirm the fare and car on WhatsApp, usually within 10 minutes." },
  { icon: ShieldCheck, title: "Nothing stored", text: "This form does not save your details. It only prepares a WhatsApp message." },
  { icon: Clock, title: "24x7", text: "Early-morning flights and late-night arrivals are normal for us." },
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
        crumbs={[{ name: "Book a Ride", path: "/book/" }]}
        eyebrow="Book a ride"
        title="Book your cab on WhatsApp"
        intro="Fill in your trip, tap the button, and WhatsApp opens with everything typed out. Press Send and we will confirm the fare and driver."
      />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-stone)] sm:p-8">
          <h2 className="text-3xl font-extrabold">Trip details</h2>
          <p className="mb-6 mt-1 text-ink-muted">All fields are required unless marked optional.</p>
          <BookingForm placeSuggestions={getPlaceSuggestions()} />
        </div>
        <aside aria-label="Booking help" className="space-y-4">
          {assurances.map((a) => (
            <div key={a.title} className="flex gap-4 rounded-2xl border border-paper-2 bg-milestone p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sarson-soft text-asphalt">
                <a.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-sans text-base font-bold [font-stretch:100%]">{a.title}</h2>
                <p className="mt-1 text-sm text-ink-muted">{a.text}</p>
              </div>
            </div>
          ))}
          <div className="on-dark rounded-2xl bg-asphalt p-6 text-paper">
            <h2 className="text-2xl font-extrabold">Prefer to talk?</h2>
            <p className="mt-1 text-on-dark-muted">Call us any time, day or night.</p>
            <a href={telLink} className="mt-4 inline-flex min-h-12 items-center gap-2 text-xl font-bold text-sarson hover:underline">
              <Phone className="size-5" aria-hidden="true" /> {site.phone.display}
            </a>
          </div>
        </aside>
      </Container>
    </>
  );
}
