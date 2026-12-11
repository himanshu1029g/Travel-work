import { stats } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";

/** Stats strip as a row of milestones. Numbers are PLACEHOLDERS in /data/content.ts. */
export function Stats() {
  return (
    <section aria-label="Sakshi Taxi Service in numbers" className="py-16 sm:py-20">
      <Container>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="milestone reveal border border-paper-2 text-center [border-radius:4.5rem_4.5rem_12px_12px]">
              <div className="h-9 bg-sarson sm:h-10" aria-hidden="true" />
              <div className="px-3 pb-6 pt-5">
                <p className="signage text-4xl font-extrabold leading-none text-asphalt sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-ink-muted sm:text-base">{s.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
