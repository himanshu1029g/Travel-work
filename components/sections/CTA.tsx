import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

const assurances = ["24x7 booking", "Clear fares", "Clean AC cars"];

export function CTA({
  title = "Ready when you are, day or night",
  text = "Tell us where and when. We will send the fare and driver details on WhatsApp.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="py-12 sm:py-16">
      <Container>
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-asphalt px-6 py-10 text-paper shadow-[0_30px_60px_-34px_rgb(23_25_30/0.8)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* a road running diagonally behind the text */}
          <div aria-hidden="true" data-parallax="-6" className="absolute -right-16 -top-10 hidden h-[160%] w-60 rotate-[24deg] bg-asphalt-2 md:block">
            <div
              data-lane-scrub="y"
              className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sarson)_0_34px,transparent_34px_64px)]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.18),transparent_65%)]"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12">
            <div className="reveal">
              <p lang="pa" className="signage text-xl font-bold text-sarson [text-transform:none]">
                {site.taglinePa}
              </p>
              <h2 id="cta-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-dark-muted">{text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {assurances.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-asphalt-3 bg-asphalt-2/80 px-3 py-1.5 text-sm text-paper/90"
                  >
                    <Check className="size-4 text-sarson" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal relative flex flex-col gap-3 rounded-3xl border border-asphalt-3/70 bg-asphalt p-4 sm:p-5 lg:max-w-sm lg:justify-self-end">
              <Link href="/book/" className={buttonClass("primary", "lg", "w-full justify-between")}>
                Book a Ride <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "w-full")}>
                <WhatsAppIcon className="size-5" /> WhatsApp us
              </a>
              <a href={telLink} className={buttonClass("outline-light", "lg", "w-full")}>
                <Phone className="size-5" aria-hidden="true" /> {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
