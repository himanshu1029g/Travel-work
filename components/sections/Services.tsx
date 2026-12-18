import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { IconByKey } from "@/components/ui/IconByKey";
import { ScreenHeading, screenClass } from "./ScreenHeading";

/**
 * Home "screen" 01: a bento grid. The lead service (outstation) is a tall dark card on the left,
 * the other four sit in a 2 x 2 grid beside it, so the whole section fits one laptop screen.
 */
export function Services() {
  const [first, ...rest] = services;
  return (
    <section aria-labelledby="services-title" className="relative bg-paper">
      <Container className={screenClass}>
        <ScreenHeading
          index="01"
          label="Services"
          id="services-title"
          title="One number for every highway trip"
          intro="An early-morning airport drop or a week in the hills: the same polite Ludhiana team on the other end of the phone."
          link={{ href: "/services/", label: "All services" }}
        />

        <ul
          className="rail mt-5 sm:mt-8 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2"
          aria-label="Services, swipe for more"
        >
          {/* Lead card: full width on tablets, a tall column on desktop */}
          <li className="reveal sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <Link
              href={`/services/#${first.id}`}
              className="on-dark group relative flex h-full flex-col overflow-hidden rounded-3xl bg-asphalt p-6 text-paper sm:p-7 shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-1"
            >
              {/* a highway running diagonally under the card */}
              <span aria-hidden="true" className="absolute -right-12 -top-10 bottom-[-2.5rem] w-28 rotate-[16deg] bg-asphalt-2">
                <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sarson)_0_26px,transparent_26px_48px)] opacity-70" />
              </span>
              <span aria-hidden="true" className="absolute -bottom-24 -left-16 size-64 rounded-full bg-sarson/10" />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-sarson text-asphalt transition-transform duration-300 group-hover:-rotate-6">
                  <IconByKey name={first.icon} className="size-6" />
                </span>
                <span className="rounded-full border border-paper/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-paper max-sm:whitespace-nowrap max-sm:tracking-[0.1em]">
                  Most booked
                </span>
              </div>

              <div className="relative mt-5 sm:mt-6 lg:mt-auto">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-sarson">{first.kicker}</p>
                <h3 className="mt-1.5 text-4xl font-extrabold">{first.title}</h3>
                <p className="mt-2.5 max-w-md text-[0.95rem] text-on-dark-muted">{first.long}</p>
                <ul className="mt-4 grid gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
                  {first.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[0.95rem] text-paper">
                      <span aria-hidden="true" className="h-1 w-4 shrink-0 rounded-full bg-sarson" /> {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-sarson">
                  Plan an outstation trip
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>

          {rest.map((s) => (
            <li key={s.id} className="reveal">
              <Link
                href={`/services/#${s.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-stone)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-sarson/60 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-sarson-soft text-asphalt transition-[background-color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-sarson">
                    <IconByKey name={s.icon} className="size-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-full border border-paper-2 text-asphalt transition-colors duration-200 group-hover:border-asphalt group-hover:bg-asphalt group-hover:text-paper"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-sign">{s.kicker}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-muted">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
