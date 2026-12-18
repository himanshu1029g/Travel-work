import { stats as homeStats, type Stat } from "@/data/content";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";

/**
 * Dark "milestone" band of counters. Used inside How it works on the home page and
 * wrapped by <Stats> on other pages. Numbers come from /content/home.json (or `items`).
 */
export function StatsBand({ items = homeStats, className = "" }: { items?: Stat[]; className?: string }) {
  return (
    <div
      className={`on-dark relative overflow-hidden rounded-3xl bg-asphalt text-paper shadow-[0_24px_48px_-28px_rgb(23_25_30/0.7)] ${className}`}
    >
      <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 top-0 opacity-90" />
      <ul aria-label={`${site.name} in numbers`} className="grid grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <li
            key={s.label}
            className={`reveal flex flex-col px-4 pb-4 pt-5 sm:justify-center sm:px-7 sm:py-6 ${
              i % 2 === 1 ? "border-l border-asphalt-2" : ""
            } ${i >= 2 ? "border-t border-asphalt-2 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="signage text-4xl font-extrabold leading-none text-sarson sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} plain={s.plain} />
            </p>
            <p className="mt-2 text-sm font-medium text-on-dark-muted sm:text-[0.95rem]">{s.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Stand-alone stats section (About page). */
export function Stats({ items = homeStats }: { items?: Stat[] }) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <StatsBand items={items} />
      </Container>
    </section>
  );
}
