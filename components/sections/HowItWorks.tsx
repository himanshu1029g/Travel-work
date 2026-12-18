import Link from "next/link";
import { ArrowRight, BadgeCheck, CarFront, ClipboardList, Navigation } from "lucide-react";
import { howItWorks } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ScreenHeading } from "./ScreenHeading";
import { buttonClass } from "@/components/ui/Button";
import { StatsBand } from "./Stats";

const stepIcons = [ClipboardList, CarFront, BadgeCheck, Navigation];

/** Four steps joined by a moving lane line, with the stats band underneath (one screen on desktop). */
export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-title"
      className="relative bg-paper py-12 sm:py-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-6">
          <ScreenHeading id="how-title" index="06" label="How it works" layout="stack" title="Four steps, zero hassle" />
          <div className="reveal flex max-w-sm flex-col items-start gap-3 sm:gap-4">
            <p className="text-ink-muted">Most rides are confirmed on WhatsApp within minutes, day or night.</p>
            <Link href="/book/" className={buttonClass("dark")}>
              Book a ride <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative mt-6 sm:mt-9 lg:mt-10">
          {/* the road joining the steps: shows in the gaps between cards */}
          <div aria-hidden="true" className="lane-move absolute inset-x-6 top-[2.8rem] hidden h-1.5 md:block" />
          <ol className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 md:grid-cols-4 md:gap-5">
            {howItWorks.map((s, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <li
                  key={s.title}
                  className="reveal group relative flex gap-3.5 rounded-3xl border border-paper-2 bg-milestone p-4 shadow-[var(--shadow-stone)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] sm:flex-col sm:gap-4 sm:p-6"
                >
                  <div className="flex shrink-0 items-start justify-between">
                    <span className="grid size-11 place-items-center sm:size-12 rounded-2xl bg-asphalt text-sarson transition-colors duration-200 group-hover:bg-sarson group-hover:text-asphalt">
                      <Icon className="size-5 sm:size-6" aria-hidden="true" />
                    </span>
                    <span aria-hidden="true" className="signage hidden text-5xl font-extrabold leading-none text-paper-2 sm:block">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold sm:text-[1.4rem]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-[0.95rem] leading-snug sm:mt-1.5 sm:leading-relaxed text-ink-muted">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <StatsBand className="mt-4 sm:mt-6 lg:mt-8" />
      </Container>
    </section>
  );
}
