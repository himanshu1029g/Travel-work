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
import { ScrollFilm } from "@/components/motion/ScrollFilm";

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

/** Chapters that fade in over the film as the taxi leaves town for the open road. */
const filmChapters = [
  {
    kicker: "Pickup",
    title: "From your door, out of the city.",
    body: "We pick you up anywhere in Ludhiana and take the quickest way onto the highway. No waiting at taxi stands.",
  },
  {
    kicker: "The open road",
    title: "Punjab, Himachal, J&K, Delhi.",
    body: "One-way or round trip, clean AC cabs and experienced highway drivers. Clear fare before you go, 24x7.",
  },
];

export function Hero() {
  return (
    <>
      <ScrollFilm chapters={filmChapters}>
        <HeroMotion>
          <p
            data-hero="eyebrow"
            lang="pa"
            className="signage inline-flex items-center gap-2 rounded-full bg-sarson px-4 py-1.5 text-base font-bold text-asphalt [text-transform:none]"
          >
            {site.taglinePa}
          </p>
          <h1 id="hero-title" className="mt-5 text-[2.5rem] font-extrabold leading-[1.02] text-paper sm:text-6xl lg:text-[4.25rem]">
            <Words text="Outstation & airport taxi from Ludhiana that" />{" "}
            <span className="relative whitespace-nowrap text-sarson">
              <Words text="shows up on time." />
            </span>
          </h1>
          <p data-hero="fade" className="mt-6 max-w-xl text-lg text-paper/85 sm:text-xl">
            One-way and round trips across Punjab, Himachal, J&amp;K and Delhi, plus airport drops and pickups. Share your
            plan and we confirm on WhatsApp in minutes. <span className="font-semibold text-sarson">Chalo, chaliye!</span>
          </p>
          <div data-hero="fade" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/book/" className={buttonClass("primary", "lg")}>
              Book a ride
            </Link>
            <a
              href={telLink}
              className={buttonClass("outline", "lg", "border-paper/50! bg-transparent! text-paper! hover:bg-paper/10!")}
            >
              <Phone className="size-5" aria-hidden="true" />
              Call {site.phone.display}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Why riders trust us">
            {trustChips.map((c) => (
              <li
                key={c.label}
                data-hero="chip"
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-asphalt/55 px-3.5 py-2 text-sm font-semibold text-paper"
              >
                <IconByKey name={c.icon} className="size-4 shrink-0 text-sarson" />
                {c.label}
              </li>
            ))}
          </ul>
        </HeroMotion>
      </ScrollFilm>

      {/* Quick booking card */}
      <section aria-labelledby="quick-booking-title" className="relative z-10">
        <Container className="relative -mt-12 pb-12 sm:-mt-16 sm:pb-16">
          <div className="reveal relative rounded-[1.75rem] border border-paper-2 bg-milestone p-4 shadow-[0_1px_0_#ede4cf,0_28px_60px_-24px_rgb(23_25_30/0.55)] sm:p-6 lg:px-8 lg:py-7">
            {/* Sarson accent along the top edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-1 rounded-b-full bg-linear-to-r from-sarson/0 via-sarson to-sarson/0"
            />
            <QuickBooking
              placeSuggestions={getPlaceSuggestions()}
              header={
                <div className="min-w-0">
                  <h2 id="quick-booking-title" className="text-2xl font-extrabold leading-tight text-asphalt sm:text-[1.75rem]">
                    Book in 30 seconds
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                    <span className="inline-block size-1.5 shrink-0 rounded-full bg-whatsapp" aria-hidden="true" />
                    No app, no sign-up. Just WhatsApp.
                  </p>
                </div>
              }
            />
          </div>
        </Container>
      </section>
    </>
  );
}
