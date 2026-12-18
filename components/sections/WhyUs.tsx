import { whyUs } from "@/data/content";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { IconByKey } from "@/components/ui/IconByKey";
import { ScreenHeading, screenClass } from "./ScreenHeading";

/**
 * Home "screen" 02 (dark): six reasons in a 3 x 2 grid of hairline-separated tiles.
 * On phones the tiles become a swipe rail so the section stays short.
 */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="on-dark relative overflow-hidden bg-asphalt text-paper">
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
      {/* "Bharosa" (trust) in Gurmukhi, as a quiet watermark */}
      <span
        aria-hidden="true"
        lang="pa"
        data-parallax="-10"
        className="pointer-events-none absolute -bottom-16 right-0 select-none font-display text-[clamp(8rem,22vw,19rem)] font-extrabold leading-none text-paper/[0.035]"
      >
        ਭਰੋਸਾ
      </span>

      <Container className={`relative ${screenClass}`}>
        <ScreenHeading
          index="02"
          label="Why Sakshi"
          id="why-title"
          tone="dark"
          title="Bharosa, kilometre after kilometre"
          intro={`On Punjab roads since ${site.foundedYear}. Our name travels with every car we send, so we keep it simple: be on time, be honest, be kind.`}
        />

        <ol
          className="rail mt-5 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-3xl sm:border sm:border-asphalt-2 sm:bg-asphalt-2 lg:grid-cols-3"
          aria-label={`Reasons to choose ${site.name}`}
        >
          {whyUs.map((w, i) => (
            <li
              key={w.title}
              className="reveal group relative rounded-3xl border border-asphalt-2 bg-asphalt p-5 transition-colors duration-300 hover:bg-[#1d2026] sm:rounded-none sm:border-0 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-sarson text-asphalt transition-transform duration-300 group-hover:-rotate-6">
                  <IconByKey name={w.icon} className="size-5" />
                </span>
                <span aria-hidden="true" className="signage text-2xl font-bold text-asphalt-3 transition-colors duration-300 group-hover:text-sarson">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 text-[1.35rem] font-extrabold text-paper">{w.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-on-dark-muted">{w.text}</p>
              {/* lane dash that extends on hover */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-5 h-1 sm:left-6 w-8 rounded-full bg-sarson/70 transition-[width] duration-300 group-hover:w-20"
              />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
