import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site } from "@/data/site";
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ContactForm } from "@/components/booking/ContactForm";

export const metadata = pageMetadata({
  title: "Contact Us: Call or WhatsApp 24x7",
  description:
    "Contact Sakshi Taxi Service, Ludhiana. Call or WhatsApp +91 85590 18327, open 24 hours. Office at Basti Jodhewal, Rahon Road, Ludhiana 141007.",
  path: "/contact/",
});

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${fullAddress}`)}&output=embed`;

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call", value: site.phone.display, href: telLink },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Head office", value: fullAddress },
    { icon: Clock, label: "Hours", value: site.hours.display },
  ];
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        eyebrow="Contact"
        title="Talk to us, any hour"
        intro="Call or WhatsApp for bookings, quotes and questions. A real person from Ludhiana answers, day and night."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
            <WhatsAppIcon className="size-5" /> WhatsApp {site.phone.display}
          </a>
          <a href={telLink} className={buttonClass("primary", "lg")}>
            <Phone className="size-5" aria-hidden="true" /> Call now
          </a>
        </div>
      </PageHeader>

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-3xl font-extrabold">Contact details</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map((c) => {
              const body = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sarson text-asphalt">
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-muted">{c.label}</span>
                    <span className="block break-words font-bold">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} className="flex min-h-11 gap-4 rounded-2xl border border-paper-2 bg-milestone p-5 transition-colors hover:border-asphalt">
                      {body}
                    </a>
                  ) : (
                    <div className="flex gap-4 rounded-2xl border border-paper-2 bg-milestone p-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-stone)] sm:p-8">
          <h2 className="text-3xl font-extrabold">Send an enquiry</h2>
          <p className="mb-6 mt-1 text-ink-muted">Ask anything. For a booking, the booking form is quicker.</p>
          <ContactForm />
        </div>
      </Container>

      <section aria-labelledby="map-title" className="pb-16">
        <Container>
          <h2 id="map-title" className="text-3xl font-extrabold">
            Find us
          </h2>
          <p className="mt-1 text-ink-muted">{fullAddress}</p>
          <div className="mt-5 aspect-[4/3] overflow-hidden rounded-3xl border border-paper-2 bg-paper-2 sm:aspect-[16/7]">
            <iframe
              title={`Map showing ${site.name} at ${fullAddress}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
