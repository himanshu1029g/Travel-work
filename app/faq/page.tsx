import { Clock, MessageCircleQuestionMark, Phone } from "lucide-react";
import { faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { screenClass } from "@/components/sections/ScreenHeading";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { groupFaqs } from "@/components/faq/categories";

export const metadata = pageMetadata({
  title: "FAQ: Booking, Fares, Airport & Outstation Taxi",
  description:
    "Answers about booking a taxi in Ludhiana: how fares work, one-way trips, payment, airport pickups, night travel, luggage, tolls and cancellations.",
  path: "/faq/",
});

export default function FaqPage() {
  const topics = groupFaqs(faqs);
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq/" }]}
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Everything riders usually ask before booking an outstation or airport taxi. Still unsure? Message us and a real person will reply."
      >
        <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
          <li className="rounded-full border border-asphalt-2 bg-asphalt-2/70 px-3.5 py-1.5">
            <span className="text-sarson">{faqs.length}</span> answers
          </li>
          <li className="rounded-full border border-asphalt-2 bg-asphalt-2/70 px-3.5 py-1.5">
            <span className="text-sarson">{topics.length}</span> topics
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-2 bg-asphalt-2/70 px-3.5 py-1.5">
            <Clock className="size-3.5 text-sarson" aria-hidden="true" /> Replies {site.hours.short}
          </li>
        </ul>
      </PageHeader>

      <section aria-labelledby="faq-browse-title" className="relative bg-paper">
        <Container className={screenClass}>
          <FaqExplorer
            topics={topics}
            headingId="faq-browse-title"
            help={
              <aside aria-labelledby="faq-help" className="on-dark relative overflow-hidden rounded-3xl bg-asphalt p-5 pb-7 text-paper sm:p-6">
                <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-0 opacity-80" />
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sarson text-asphalt">
                    <MessageCircleQuestionMark className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id="faq-help" className="text-xl font-extrabold">
                      Didn&rsquo;t find your answer?
                    </h2>
                    <p className="mt-1 text-sm text-on-dark-muted">
                      A real person from {site.address.city} replies within minutes, {site.hours.short}, on{" "}
                      <span className="whitespace-nowrap font-semibold text-paper">{site.phone.display}</span>.
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid gap-2.5 min-[360px]:grid-cols-2">
                  <a
                    href={waLink(`Hello ${site.name}, I have a question.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("whatsapp", "md", "w-full max-sm:px-3")}
                  >
                    <WhatsAppIcon className="size-5" /> WhatsApp
                  </a>
                  <a href={telLink} className={buttonClass("outline-light", "md", "w-full max-sm:px-3")}>
                    <Phone className="size-4" aria-hidden="true" /> Call now
                  </a>
                </div>
              </aside>
            }
          />
        </Container>
      </section>
    </>
  );
}
