import Image from "next/image";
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
import { HeroMotion } from "@/components/motion/HeroMotion";
import { HeroIllustration } from "./HeroIllustration";

/** Splits a phrase into masked words so GSAP can slide each one up (text stays real, selectable text). */
function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={`${w}-${i}`}>
      <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
        <span className="hero-word inline-block will-change-transform">{w}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* warm wash + faint road grid behind the hero */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_85%_20%,#FCEFC7_0%,transparent_70%)]" />
      <HeroMotion>
        <Container className="grid items-center gap-10 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-14 lg:pt-16">
          <div>
            <p
              data-hero="eyebrow"
              lang="pa"
              className="signage inline-flex items-center gap-2 rounded-full bg-asphalt px-4 py-1.5 text-base font-bold text-sarson [text-transform:none]"
            >
              {site.taglinePa}
            </p>
            <h1 id="hero-title" className="mt-5 text-[2.6rem] font-extrabold leading-[1] sm:text-6xl lg:text-[4.25rem]">
              <Words text="Outstation & airport taxi from Ludhiana that" />{" "}
              <span className="relative whitespace-nowrap">
                <Words text="shows up on time." />
                <span
                  aria-hidden="true"
                  data-hero="underline"
                  className="absolute -bottom-0.5 left-0 -z-10 h-3 w-[calc(100%-0.35em)] rounded-full bg-sarson/85"
                />
              </span>
            </h1>
            <p data-hero="fade" className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">
              One-way and round trips across Punjab, Himachal, J&amp;K and Delhi, plus airport drops and pickups, in
              clean AC cabs with experienced drivers. Share your plan, we confirm on WhatsApp in minutes.{" "}
              <span className="font-semibold text-asphalt">Chalo, chaliye!</span>
            </p>
            <div data-hero="fade" className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book/" className={buttonClass("primary", "lg")}>
                Book a Ride
              </Link>
              <a href={telLink} className={buttonClass("outline", "lg")}>
                <Phone className="size-5" aria-hidden="true" />
                Call {site.phone.display}
              </a>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap" aria-label="Why riders trust us">
              {trustChips.map((c) => (
                <li
                  key={c.label}
                  data-hero="chip"
                  className="inline-flex items-center gap-2 rounded-full border border-sarson/40 bg-sarson-soft px-3.5 py-2 text-sm font-semibold text-asphalt"
                >
                  <IconByKey name={c.icon} className="size-4 shrink-0 text-sign" />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>

          <div data-hero="art" className="relative mx-auto w-full max-w-xl">
            <div data-hero="art-parallax">
              <HeroIllustration className="h-auto w-full drop-shadow-[0_30px_40px_rgb(23_25_30/0.18)]" />
            </div>
            {/* Brand badge: the speed-S mark rolls in, like a wheel */}
            <div
              data-hero="badge"
              className="absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl border border-asphalt-2 bg-asphalt py-2.5 pl-2.5 pr-5 text-paper shadow-[var(--shadow-lift)] sm:-left-6 sm:bottom-8"
            >
              <span data-hero-mark className="block size-12 shrink-0">
                <Image src="/images/logo/sakshi-mark.svg" alt="" width={48} height={48} className="size-12" />
              </span>
              <span className="leading-tight">
                <span className="signage block text-lg font-extrabold text-sarson">Outstation · Airport</span>
                <span className="text-sm text-on-dark-muted">One-way &amp; round trips, 24x7</span>
              </span>
            </div>
          </div>
        </Container>
      </HeroMotion>

      {/* Quick booking card */}
      <Container className="relative pb-14 pt-4">
        <div className="reveal rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-lift)] sm:p-7">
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
