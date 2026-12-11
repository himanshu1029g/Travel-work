import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { trustChips } from "@/data/content";
import { getPlaceSuggestions } from "@/data/places";
import { telLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";
import { IconByKey } from "@/components/ui/IconByKey";
import { QuickBooking } from "@/components/booking/QuickBooking";
import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* warm wash behind the hero */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_85%_20%,#FCEFC7_0%,transparent_70%)]" />
      <Container className="grid items-center gap-10 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-14 lg:pt-16">
        <div className="hero-stagger">
          <p lang="pa" className="signage inline-flex items-center gap-2 rounded-full bg-asphalt px-4 py-1.5 text-base font-bold text-sarson [text-transform:none]">
            {site.taglinePa}
          </p>
          <h1 id="hero-title" className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-[4.25rem]">
            Taxi service in Ludhiana that <span className="relative whitespace-nowrap">
              shows up on time
              <span aria-hidden="true" className="hero-underline absolute -bottom-1 left-0 -z-10 h-2.5 w-full rounded-full bg-sarson/80" />
            </span>
            .
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted sm:text-xl">
            Local rides, outstation trips and airport drops in clean AC cabs with polite local drivers. Share your
            plan, we confirm on WhatsApp in minutes. <span className="font-semibold text-asphalt">Chalo, chaliye!</span>
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/book/" className={buttonClass("primary", "lg")}>
              Book a Ride
            </Link>
            <a href={telLink} className={buttonClass("outline", "lg")}>
              <Phone className="size-5" aria-hidden="true" />
              Call {site.phone.display}
            </a>
          </div>
          <ul className="chip-pop mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap" aria-label="Why riders trust us">
            {trustChips.map((c) => (
              <li
                key={c.label}
                className="inline-flex items-center gap-2 rounded-full border border-sarson/40 bg-sarson-soft px-3.5 py-2 text-sm font-semibold text-asphalt"
              >
                <IconByKey name={c.icon} className="size-4 shrink-0 text-sign" />
                {c.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-enter relative mx-auto w-full max-w-xl">
          <HeroIllustration className="h-auto w-full drop-shadow-[0_30px_40px_rgb(23_25_30/0.18)]" />
        </div>
      </Container>

      {/* Quick booking card */}
      <Container className="relative pb-14">
        <div className="rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-lift)] sm:p-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Book in 30 seconds</h2>
            <p className="text-sm text-ink-muted">No app, no sign-up. Just WhatsApp.</p>
          </div>
          <QuickBooking placeSuggestions={getPlaceSuggestions()} />
        </div>
      </Container>
    </section>
  );
}
