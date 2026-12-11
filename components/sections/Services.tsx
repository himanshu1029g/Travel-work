import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconByKey } from "@/components/ui/IconByKey";

export function Services() {
  const [first, ...rest] = services;
  return (
    <section aria-labelledby="services-title" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="services-title"
            eyebrow="What we do"
            title="One number for every ride"
            intro="From a quick drop at Ludhiana station to a week in the hills, it is the same polite team on the other end of the phone."
          />
          <Link href="/services/" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
            All services <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="rail mt-10 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4" aria-label="Services, swipe for more">
          {/* Lead card spans two columns on large screens */}
          <li className="reveal sm:col-span-2">
            <Link
              href="/services/#local"
              className="on-dark group flex h-full flex-col justify-between rounded-2xl bg-asphalt p-7 text-paper transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <span className="grid size-14 place-items-center rounded-2xl bg-sarson text-asphalt transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <IconByKey name={first.icon} className="size-7" />
                </span>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-sarson">{first.kicker}</p>
                <h3 className="mt-2 text-4xl font-extrabold">{first.title}</h3>
                <p className="mt-3 max-w-lg text-on-dark-muted">{first.long}</p>
              </div>
              <ul className="mt-6 grid gap-2 sm:grid-cols-3">
                {first.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-paper">
                    <span aria-hidden="true" className="h-1 w-4 rounded-full bg-sarson" /> {p}
                  </li>
                ))}
              </ul>
            </Link>
          </li>
          {rest.map((s) => (
            <li key={s.id} className="reveal">
              <Link
                href={`/services/#${s.id}`}
                className="group flex h-full flex-col rounded-2xl border border-paper-2 bg-milestone p-6 shadow-[var(--shadow-stone)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-sarson-soft text-asphalt transition-[background-color,transform] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-sarson">
                  <IconByKey name={s.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-ink-muted">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
