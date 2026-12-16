import Link from "next/link";
import { Check, Phone } from "lucide-react";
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
    <section aria-labelledby="cta-title" className="py-16 sm:py-20">
      <Container>
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-asphalt px-6 py-12 text-paper sm:px-12 sm:py-16">
          {/* a road running diagonally behind the text */}
          <div aria-hidden="true" data-parallax="-6" className="absolute -right-24 -top-10 h-[150%] w-72 rotate-[24deg] bg-asphalt-2">
            <div data-lane-scrub="y" className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sarson)_0_34px,transparent_34px_64px)]" />
          </div>
          <div className="reveal relative max-w-2xl">
            <p lang="pa" className="signage text-xl font-bold text-sarson [text-transform:none]">
              {site.taglinePa}
            </p>
            <h2 id="cta-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-on-dark-muted">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/book/" className={buttonClass("primary", "lg")}>
                Book a Ride
              </Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
                <WhatsAppIcon className="size-5" /> WhatsApp us
              </a>
              <a href={telLink} className={buttonClass("outline-light", "lg")}>
                <Phone className="size-5" aria-hidden="true" /> {site.phone.display}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-on-dark-muted">
              {assurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-sarson" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
