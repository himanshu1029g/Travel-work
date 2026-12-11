import { faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

export const metadata = pageMetadata({
  title: "FAQ: Booking, Fares, Airport & Outstation Taxi",
  description:
    "Answers about booking a taxi in Ludhiana: how fares work, one-way trips, payment, airport pickups, night travel, luggage, tolls, cancellations and rentals.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq/" }]}
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Everything riders usually ask before booking. Still unsure? Message us, a real person replies."
      />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.4fr_0.6fr]">
        <Accordion items={faqs} headingLevel="h2" />
        <aside aria-labelledby="faq-help" className="lg:sticky lg:top-28 lg:self-start">
          <div className="on-dark rounded-3xl bg-asphalt p-6 text-paper">
            <h2 id="faq-help" className="text-2xl font-extrabold">
              Didn&rsquo;t find your answer?
            </h2>
            <p className="mt-2 text-on-dark-muted">We reply on WhatsApp within minutes, {site.hours.short}.</p>
            <a href={waLink("Hello Sakshi Taxi Service, I have a question.")} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md", "mt-5 w-full")}>
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
            </a>
            <a href={telLink} className={buttonClass("outline-light", "md", "mt-3 w-full")}>
              Call {site.phone.display}
            </a>
          </div>
        </aside>
      </Container>
    </>
  );
}
