import { Check, Headphones, IndianRupee, Quote, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { aboutPage as about } from "@/data/content";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PhotoOrPlaceholder } from "@/components/ui/ImagePlaceholder";
import { Counter } from "@/components/ui/Counter";
import { ScreenHeading, screenClass } from "@/components/sections/ScreenHeading";
import { CTA } from "@/components/sections/CTA";
import { EstStone } from "@/components/about/EstStone";

export const metadata = pageMetadata({
  title: about.meta.title,
  description: about.meta.description,
  path: "/about/",
});

/** Icons for the four values, in the order they appear in /content/about.json (falls back to a check). */
const valueIcons: LucideIcon[] = [ShieldCheck, Sparkles, IndianRupee, Headphones];

export default function AboutPage() {
  const firstYear = about.timeline[0]?.year ?? String(site.foundedYear);
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About", path: "/about/" }]}
        eyebrow={about.header.eyebrow}
        title={about.header.title}
        intro={about.header.intro}
        watermark={site.taglinePa}
        watermarkLang="pa"
        aside={<EstStone />}
        asideDesktopOnly
      />

      {/* 01 Story: copy on the left, photo + numbers on the right */}
      <section aria-labelledby="story-title" className="relative bg-paper">
        <Container className={screenClass}>
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <ScreenHeading
                index="01"
                label={about.story.title}
                id="story-title"
                layout="stack"
                title={`A Ludhiana family business since ${site.foundedYear}`}
              />
              <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-ink-muted">
                {about.story.paragraphs.map((p, i) => (
                  <p key={p} className={`reveal ${i === 0 ? "text-[1.1rem] text-asphalt" : ""}`}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="reveal relative">
              <PhotoOrPlaceholder
                src={about.story.image.src}
                alt={about.story.image.alt}
                label={about.story.image.label}
                icon="office"
                aspect="5 / 4"
                width={800}
                height={640}
                className={`rounded-3xl ${about.story.image.src ? "" : "max-lg:aspect-auto! max-lg:flex-row max-lg:pb-[4.5rem]"}`}
              />
              <ul
                aria-label={`${site.name} in numbers`}
                className="relative mx-3 -mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-paper-2 bg-milestone shadow-[var(--shadow-lift)] sm:mx-6 sm:grid-cols-4"
              >
                {about.stats.map((s, i) => (
                  <li
                    key={s.label}
                    className={`px-4 py-4 ${i % 2 === 1 ? "border-l border-paper-2" : ""} ${
                      i >= 2 ? "border-t border-paper-2 sm:border-t-0" : ""
                    } ${i === 2 ? "sm:border-l" : ""}`}
                  >
                    <p className="signage text-3xl font-extrabold leading-none text-asphalt">
                      <Counter value={s.value} suffix={s.suffix} plain={s.plain} />
                    </p>
                    <p className="mt-1.5 text-xs font-medium leading-snug text-ink-muted">{s.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 Journey: a road with four milestones */}
      <section aria-labelledby="journey-title" className="on-dark relative overflow-hidden bg-asphalt text-paper">
        <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 size-[32rem] rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.10),transparent_65%)]"
        />
        <Container className={`relative ${screenClass}`}>
          <ScreenHeading
            index="02"
            label="Our journey"
            id="journey-title"
            tone="dark"
            title={`From ${firstYear} to today`}
            intro="The cars got newer and the bookings moved to WhatsApp. The way we work did not change."
          />

          <div className="relative mt-7 sm:mt-10 lg:mt-12">
            {/* the road the milestones stand on (desktop) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[1.1rem] hidden h-3 rounded-full bg-asphalt-2 lg:block">
              <span data-lane-scrub className="lane-dashes absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 bg-[length:52px_4px] opacity-70" />
            </div>
            <ol className="relative grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {about.timeline.map((t, i) => (
                <li key={t.title} className="reveal relative">
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 z-10 mx-0 flex h-12 w-10 flex-col overflow-hidden rounded-b-md rounded-t-full bg-milestone shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] sm:relative sm:left-auto sm:top-auto"
                  >
                    <span className="h-4 bg-sarson" />
                    <span className="signage grid flex-1 place-items-center text-sm font-extrabold text-asphalt">{i + 1}</span>
                  </span>
                  <div className="rounded-3xl border border-asphalt-2 bg-[#1d2026] p-4 sm:mt-4 sm:h-[calc(100%-4rem)] sm:p-6 transition-colors duration-300 hover:border-sarson/40">
                    <p className="signage text-sm font-bold tracking-[0.12em] text-sarson max-sm:pl-[3.25rem]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {t.year}
                    </p>
                    <h3 className="mt-1 text-[1.3rem] font-extrabold text-paper max-sm:min-h-6 max-sm:pl-[3.25rem] sm:mt-2 sm:text-[1.4rem]">{t.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-on-dark-muted">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 03 Founder note */}
      <section aria-labelledby="founder-title" className="relative border-b border-paper-2 bg-milestone">
        <Container className={screenClass}>
          <div className="grid items-center gap-9 sm:gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className={`reveal relative mx-auto w-full sm:max-w-[20rem] ${about.founder.image.src ? "max-w-[15rem]" : ""}`}>
              <span aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-3xl bg-sarson-soft max-sm:-left-2 max-sm:-top-2" />
              <PhotoOrPlaceholder
                src={about.founder.image.src}
                alt={about.founder.image.alt}
                label={about.founder.image.label}
                icon="person"
                aspect="4 / 5"
                width={640}
                height={800}
                className={`relative rounded-3xl ${about.founder.image.src ? "" : "max-lg:aspect-auto! max-lg:flex-row max-lg:pb-9 max-lg:pt-6"}`}
              />
              <p className="absolute -bottom-4 right-4 rounded-full bg-asphalt px-4 py-2 text-sm font-bold text-paper shadow-[var(--shadow-lift)]">
                Since {site.foundedYear}
              </p>
            </div>

            <figure>
              <ScreenHeading
                index="03"
                label={about.founder.eyebrow}
                id="founder-title"
                layout="stack"
                title="Treat every passenger like family"
              />
              <blockquote className="reveal relative mt-6 space-y-4 text-[1.05rem] leading-relaxed text-ink-muted sm:text-lg">
                <Quote aria-hidden="true" className="absolute -left-1 -top-2 size-10 -translate-x-full text-sarson max-lg:hidden" />
                {about.founder.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </blockquote>
              <figcaption className="reveal mt-6 flex items-center gap-4">
                <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-sarson" />
                <span>
                  <span className="block text-2xl font-extrabold text-asphalt [font-family:var(--font-display)] [font-stretch:82%]">
                    {about.founder.name}
                  </span>
                  <span className="text-sm text-ink-muted">{about.founder.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* 04 Values + driver standards */}
      <section aria-labelledby="values-title" className="on-dark relative overflow-hidden bg-asphalt text-paper">
        <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
        <Container className={`relative ${screenClass}`}>
          <ScreenHeading
            index="04"
            label="What we stand for"
            id="values-title"
            tone="dark"
            title="Four promises, and the drivers who keep them"
            intro="We only send drivers we would trust with our own parents."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_0.7fr] lg:gap-6">
            <ul
              aria-label="Our promises"
              className="grid gap-3 sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-3xl sm:border sm:border-asphalt-2 sm:bg-asphalt-2"
            >
              {about.values.map((v, i) => {
                const Icon = valueIcons[i] ?? Check;
                return (
                  <li
                    key={v.title}
                    className="reveal group relative rounded-3xl border border-asphalt-2 bg-asphalt p-4 max-sm:flex max-sm:gap-3.5 sm:p-6 transition-colors duration-300 hover:bg-[#1d2026] sm:rounded-none sm:border-0"
                  >
                    <div className="shrink-0 sm:flex sm:items-center sm:justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-sarson text-asphalt transition-transform duration-300 group-hover:-rotate-6">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span aria-hidden="true" className="signage text-2xl font-bold text-asphalt-3 transition-colors duration-300 group-hover:text-sarson max-sm:absolute max-sm:right-4 max-sm:top-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[1.35rem] font-extrabold text-paper max-sm:pr-9 sm:mt-4">{v.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-on-dark-muted sm:mt-1.5">{v.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="reveal relative overflow-hidden rounded-3xl bg-sarson p-5 text-asphalt sm:p-7">
              <span aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-[#ffc21a]" />
              <p className="relative text-xs font-bold uppercase tracking-[0.2em]">Driver standards</p>
              <h3 className="relative mt-1.5 text-[1.7rem] font-extrabold">Who will be behind the wheel</h3>
              <ul className="relative mt-4 space-y-2.5">
                {about.driverStandards.map((d) => (
                  <li key={d} className="flex gap-3 text-[0.92rem] font-medium leading-snug">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-asphalt text-sarson">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CTA title={about.cta.title} text={about.cta.text} />
    </>
  );
}
