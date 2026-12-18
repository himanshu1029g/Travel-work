import { howItWorks, whyUs } from "@/data/content";
import { IconByKey } from "@/components/ui/IconByKey";
import { ScreenHeading } from "@/components/sections/ScreenHeading";
import { HowItWorksRoad } from "./HowItWorksRoad";

/**
 * Services page "screen" (dark): the four booking steps as a highway drive. A small taxi passes
 * four milestone stones as you scroll (see HowItWorksRoad), then the assurances (why us)
 * as a compact strip of icon chips.
 */
export function ProcessStrip({ index }: { index: string }) {
  return (
    <section aria-labelledby="process-title" className="on-dark relative bg-asphalt text-paper">
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0 z-10" />
      <HowItWorksRoad
        steps={howItWorks}
        heading={
          <ScreenHeading
            index={index}
            label="How it works"
            id="process-title"
            tone="dark"
            title="Booked in a minute, driven with care"
            intro="No app, no login. One WhatsApp message and a real person in Ludhiana takes it from there."
          />
        }
        footer={
          <div className="mt-6 border-t border-asphalt-2 pt-5 sm:mt-8">
            <h3 className="sr-only">What you get on every trip</h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
              {whyUs.map((w) => (
                <li
                  key={w.title}
                  className="reveal flex items-center gap-2.5 rounded-xl border border-asphalt-2 bg-asphalt-2/50 px-2.5 py-2.5 sm:px-3 transition-colors duration-200 hover:border-sarson/40"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sarson/15 text-sarson">
                    <IconByKey name={w.icon} className="size-4" />
                  </span>
                  <span className="text-sm font-semibold leading-tight text-paper">{w.title}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />
    </section>
  );
}
