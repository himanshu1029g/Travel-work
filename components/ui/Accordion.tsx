import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

/**
 * Accessible accordion on native <details>/<summary>: keyboard and screen-reader
 * support for free, no client JS. Smooth height animation is in globals.css.
 */
export function Accordion({ items, headingLevel = "h3" }: { items: Faq[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="accordion divide-y divide-paper-2 overflow-hidden rounded-2xl border border-paper-2 bg-milestone shadow-[var(--shadow-stone)]">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-paper/60 sm:px-6">
            <H className="font-sans text-base font-semibold leading-snug [font-stretch:100%] sm:text-[1.05rem]">
              {item.q}
            </H>
            <span
              aria-hidden="true"
              className="accordion-icon grid size-8 shrink-0 place-items-center rounded-full bg-sarson-soft text-asphalt transition-transform duration-300"
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <div className="px-5 pb-5 text-ink-muted sm:px-6">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
