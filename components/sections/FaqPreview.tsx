import Link from "next/link";
import { ArrowRight, MessageCircleQuestionMark, Phone, Plus } from "lucide-react";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { ScreenHeading } from "./ScreenHeading";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Two-column FAQ teaser. Native <details> sharing one `name`, so only one answer is open
 * at a time (keeps the section inside one screen); no client JS. Height animation comes
 * from the global `.accordion` styles.
 */
export function FaqPreview() {
  return (
    <section
      aria-labelledby="faq-title"
      className="relative bg-paper py-12 sm:py-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center"
    >
      <Container className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <ScreenHeading
            id="faq-title"
            index="08" label="Questions" layout="stack"
            title="Before you book"
            intro="Short answers to what riders ask us most."
          />
          <Link
            href="/faq/"
            className="reveal mt-2 inline-flex sm:mt-5 min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline"
          >
            Read all FAQs <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <div className="reveal on-dark relative mt-4 overflow-hidden rounded-3xl bg-asphalt p-5 sm:mt-8 text-paper sm:p-7">
            <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-0 opacity-80" />
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sarson text-asphalt">
                <MessageCircleQuestionMark className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xl font-extrabold [font-family:var(--font-display)] [font-stretch:82%]">
                  Still have a question?
                </p>
                <p className="mt-1 text-sm text-on-dark-muted">A real person from Ludhiana answers, {site.hours.short}.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 max-sm:pb-1 max-sm:[&>a]:grow sm:mt-5 sm:gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
              <a href={telLink} className={buttonClass("outline-light")}>
                <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
              </a>
            </div>
          </div>
        </div>

        <div className="accordion space-y-2.5 sm:space-y-3">
          {homeFaqs.map((item, i) => (
            <details
              key={item.q}
              name="home-faq"
              open={i === 0}
              className="reveal group rounded-2xl border border-paper-2 bg-milestone/70 transition-[background-color,border-color,box-shadow] duration-200 hover:border-asphalt/20 open:border-sarson/70 open:bg-milestone open:shadow-[var(--shadow-stone)]"
            >
              <summary className="flex min-h-14 items-center gap-3 px-4 py-3 text-left sm:gap-4 sm:px-6 sm:py-4">
                <span aria-hidden="true" className="signage w-7 shrink-0 text-xl font-extrabold text-sarson-deep">
                  0{i + 1}
                </span>
                <h3 className="flex-1 font-sans text-base font-semibold leading-snug [font-stretch:100%] sm:text-[1.05rem]">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="accordion-icon grid size-8 shrink-0 place-items-center rounded-full bg-sarson-soft text-asphalt transition-[transform,background-color] duration-300 group-open:bg-sarson"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <div className="px-4 pb-4 text-[0.95rem] leading-relaxed text-ink-muted sm:pb-5 sm:pl-[4.25rem] sm:pr-6">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
