import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeIndianRupee, Clock, Headset, Mail, MapPin, Navigation, Phone, ShieldCheck, Wallet } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { faqs } from "@/data/faqs";
import { fullAddress, site, whatsapp } from "@/data/site";
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ContactForm } from "@/components/booking/ContactForm";
import { ScreenHeading } from "@/components/sections/ScreenHeading";

const contactLine =
  whatsapp.display === site.phone.display
    ? `Call or WhatsApp ${site.phone.display}`
    : `Call ${site.phone.display} or WhatsApp ${whatsapp.display}`;

export const metadata = pageMetadata({
  title: "Contact Us: Call or WhatsApp 24x7",
  description:
    `Contact ${site.name}, ${site.address.city}. ${contactLine}, ${site.hours.display.toLowerCase()}. Office: ${fullAddress}.`,
  path: "/contact/",
});

const mapQuery = encodeURIComponent(`${site.name}, ${fullAddress}`);
const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

type ContactCard = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  action: string;
  href: string;
  external?: boolean;
  featured?: boolean;
};

const cards: ContactCard[] = [
  { Icon: Phone, label: "Call us", value: site.phone.display, action: "Tap to call", href: telLink, featured: true },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: whatsapp.display, action: "Start a chat", href: waLink(), external: true },
  { Icon: Mail, label: "Email", value: site.email, action: "Write to us", href: `mailto:${site.email}` },
  { Icon: Clock, label: "Hours", value: site.hours.display, action: "Book any time", href: "/book/" },
];

const assurances = [
  { Icon: Headset, title: "A real person answers", text: `Our ${site.address.city} desk picks up day and night.` },
  { Icon: BadgeIndianRupee, title: "Fare confirmed first", text: "You get the final fare on WhatsApp before the trip." },
  { Icon: Wallet, title: "Pay by cash or UPI", text: "Outstation trips may need a small advance." },
  { Icon: ShieldCheck, title: "Driver details shared", text: "Name and car number sent before pickup." },
];

/** A few practical questions people ask before getting in touch. */
const contactFaqs = ["How do I book", "payment", "cancellation", "airport"]
  .map((k) => faqs.find((f) => f.q.toLowerCase().includes(k.toLowerCase())))
  .filter((f): f is (typeof faqs)[number] => !!f)
  .slice(0, 4);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        eyebrow="Contact"
        title="Talk to us, any hour"
        intro="Call or WhatsApp for bookings, quotes and questions. A real person from Ludhiana answers, day and night."
      />

      <section aria-label="Contact details and enquiry form" className="pb-14 sm:pb-20">
        <Container className="relative z-10 -mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
          {/* Contact cards: one compact line each on phones */}
          <div>
            <h2 className="sr-only">Contact details</h2>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {cards.map(({ Icon, label, value, action, href, external, featured }) => {
                const isInternal = href.startsWith("/");
                const cls = `group grid h-full min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5 rounded-3xl border px-4 py-3 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 sm:flex sm:flex-col sm:items-stretch sm:p-5 ${
                  featured
                    ? "on-dark border-asphalt bg-asphalt text-paper shadow-[0_24px_40px_-26px_rgb(23_25_30/0.9)]"
                    : "border-paper-2 bg-milestone shadow-[var(--shadow-stone)] hover:border-asphalt-3/40 hover:shadow-[var(--shadow-lift)]"
                }`;
                const body = (
                  <>
                    <span className="contents sm:flex sm:items-center sm:justify-between">
                      <span
                        className={`col-start-1 row-span-3 row-start-1 grid size-11 place-items-center rounded-2xl ${
                          label === "WhatsApp" ? "bg-whatsapp text-asphalt" : "bg-sarson text-asphalt"
                        }`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className={`col-start-3 row-span-3 row-start-1 size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          featured ? "text-sarson" : "text-ink-muted"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                    <span className={`col-start-2 row-start-1 text-xs font-bold uppercase tracking-[0.16em] sm:mt-4 ${featured ? "text-sarson" : "text-sign"}`}>
                      {label}
                    </span>
                    <span className="col-start-2 row-start-2 break-words text-base max-[359px]:text-sm font-bold leading-snug sm:mt-0.5 sm:text-lg sm:leading-snug">{value}</span>
                    <span className={`col-start-2 row-start-3 text-sm max-sm:leading-snug sm:mt-auto sm:pt-2 ${featured ? "text-on-dark-muted" : "text-ink-muted"}`}>{action}</span>
                  </>
                );
                return (
                  <li key={label}>
                    {isInternal ? (
                      <Link href={href} className={cls}>
                        {body}
                      </Link>
                    ) : (
                      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {body}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: enquiry form */}
          <div className="rounded-3xl border border-paper-2 bg-milestone p-4 shadow-[var(--shadow-lift)] sm:p-7 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sign">Enquiry</p>
                <h2 className="mt-0.5 text-2xl font-extrabold leading-tight sm:text-3xl">Send us a message</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Ask anything. Ready to travel?{" "}
                  <Link href="/book/" className="font-semibold text-sign underline-offset-4 hover:underline">
                    The booking form is quicker
                  </Link>
                  .
                </p>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-sign-soft px-3 py-1 text-xs font-bold text-sign sm:inline-flex">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-sign" /> {site.hours.short}
              </span>
            </div>
            <ContactForm />
          </div>

          {/* Map: after the form on phones, under the contact cards on desktop */}
          <div className="overflow-hidden rounded-3xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] lg:col-start-1 lg:row-start-2">
            <div className="aspect-[16/9] bg-paper-2 sm:aspect-auto sm:h-64 lg:h-56">
              <iframe
                title={`Map showing ${site.name} at ${fullAddress}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />
            </div>
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sarson-soft text-asphalt">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-sign">Head office</p>
                  <address className="not-italic font-semibold leading-snug">{fullAddress}</address>
                  <p className="text-sm text-ink-muted">{site.hours.display}</p>
                </div>
              </div>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("outline", "md", "shrink-0 whitespace-nowrap")}
              >
                <Navigation className="size-4" aria-hidden="true" /> Directions
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Assurance + quick FAQ */}
      <section aria-labelledby="contact-faq" className="border-y border-paper-2 bg-milestone py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div>
              <ScreenHeading
                index="01"
                label="Before you call"
                id="contact-faq"
                layout="stack"
                title="Quick answers"
                intro="The questions we hear most. For anything else, just ask on WhatsApp."
              />
              <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
                {assurances.map(({ Icon, title, text }) => (
                  <li key={title} className="reveal flex gap-3 rounded-2xl border border-paper-2 bg-paper/50 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-asphalt text-sarson">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold leading-snug">{title}</span>
                      <span className="block text-sm text-ink-muted">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal">
              <Accordion items={contactFaqs} />
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/faq/"
                  className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline"
                >
                  See all questions
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md")}>
                  <WhatsAppIcon className="size-5" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
