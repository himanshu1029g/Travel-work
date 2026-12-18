import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RouteInfo } from "@/data/routes";
import { formatINR } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { RouteCard } from "@/components/ui/RouteCard";
import { ScreenHeading } from "@/components/sections/ScreenHeading";
import { RouteLine } from "./RouteLine";
import { toSummary } from "./summary";

/** The most popular trip as one big road sign, the next four as tickets beside it. */
export function FeaturedRoutes({ routes }: { routes: RouteInfo[] }) {
  const [lead, ...rest] = routes;
  if (!lead) return null;
  const s = toSummary(lead);
  return (
    <section aria-labelledby="featured-title" className="py-12 sm:py-14">
      <Container>
        <ScreenHeading
          index="01"
          label="Popular"
          id="featured-title"
          title="Popular trips from Ludhiana"
          intro="Fixed one-way fares, with fuel and driver included."
        />
        <div className="mt-7 grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[1.05fr_1fr]">
          <Link
            href={`/routes/${s.slug}/`}
            className="reveal on-dark group relative flex flex-col overflow-hidden rounded-3xl bg-asphalt p-5 text-paper shadow-[var(--shadow-lift)] sm:p-8"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.22),transparent_65%)]"
            />
            <p className="relative flex items-center justify-between gap-4 text-sm font-semibold text-on-dark-muted">
              <span>{s.from} to</span>
              <span className="tabular-nums text-paper">
                {s.km} km · {s.time}
              </span>
            </p>
            <h3 className="signage relative mt-2 text-[clamp(2.9rem,12vw,5.25rem)] font-extrabold leading-[0.9] text-paper lg:text-[4.9rem]">
              {s.to}
            </h3>
            <RouteLine tone="dark" className="relative mt-4 sm:mt-5" />
            <p className="relative mt-4 max-w-md sm:mt-5 text-on-dark-muted">{lead.summary}</p>
            <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 pt-5 sm:pt-6">
              {s.fare !== null && (
                <p className="leading-none">
                  <span className="block text-sm text-on-dark-muted">One way from</span>
                  <span className="signage mt-1.5 block text-5xl font-extrabold leading-none tabular-nums text-sarson">{formatINR(s.fare)}</span>
                </p>
              )}
              <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl min-[400px]:w-auto bg-sarson px-5 font-semibold text-asphalt transition-colors duration-200 group-hover:bg-[#ffc21a]">
                Fares and road notes
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {rest.slice(0, 4).map((r, i) => (
              <li key={r.slug} className="reveal sm:min-h-44">
                <RouteCard route={toSummary(r)} tone={i === 0 ? "sarson" : "light"} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
