import Link from "next/link";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconByKey } from "@/components/ui/IconByKey";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Taxi Services in Ludhiana: Local, Outstation, Airport",
  description:
    "Local cabs, one-way outstation taxis, airport transfers, 8 hr/80 km rentals, corporate, wedding cabs and Tempo Traveller on rent in Ludhiana. Book on WhatsApp.",
  path: "/services/",
});

export default function ServicesPage() {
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
        title="Every kind of ride, one trusted team"
        intro="Whether it is a five-minute drop or a five-day yatra, you get the same clean car, the same polite driver and the same honest fare."
      />

      <Container className="py-12 sm:py-16">
        <nav aria-label="Jump to a service" className="-mx-1 mb-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper-2 bg-milestone px-4 text-sm font-semibold hover:border-asphalt"
            >
              <IconByKey name={s.icon} className="size-4 text-sign" /> {s.title}
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          {services.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className={`reveal scroll-mt-28 grid gap-6 overflow-hidden rounded-3xl border p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center ${
                i % 2 === 0 ? "border-paper-2 bg-milestone" : "on-dark border-asphalt bg-asphalt text-paper"
              }`}
            >
              <div>
                <span className="grid size-14 place-items-center rounded-2xl bg-sarson text-asphalt">
                  <IconByKey name={s.icon} className="size-7" />
                </span>
                <p className={`mt-5 text-sm font-bold uppercase tracking-[0.16em] ${i % 2 === 0 ? "text-sign" : "text-sarson"}`}>
                  {s.kicker}
                </p>
                <h2 id={`${s.id}-title`} className="mt-1 text-4xl font-extrabold sm:text-5xl">
                  {s.title}
                </h2>
                <p className={`mt-3 text-lg ${i % 2 === 0 ? "text-ink-muted" : "text-on-dark-muted"}`}>{s.long}</p>
              </div>
              <div>
                <ul className="space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sarson text-asphalt">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-medium">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={waLink(s.waText)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md")}>
                    <WhatsAppIcon className="size-5" /> Book on WhatsApp
                  </a>
                  <Link
                    href={`/book/?trip=${s.tripType}`}
                    className={buttonClass(i % 2 === 0 ? "outline" : "outline-light", "md")}
                  >
                    Use the booking form
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </Container>
      <CTA />
    </>
  );
}
