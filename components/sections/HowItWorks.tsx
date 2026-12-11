import { howItWorks } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-paper-2/60 py-16 sm:py-24">
      <Container>
        <SectionHeading id="how-title" eyebrow="How it works" title="Four steps, zero hassle" align="center" />
        <div className="relative mt-12">
          {/* the road: moving lane dashes connecting the steps */}
          <div aria-hidden="true" className="lane-move absolute left-[12.5%] right-[12.5%] top-[1.6rem] hidden h-1.5 md:block" />
        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
          {howItWorks.map((s, i) => (
            <li key={s.title} className="reveal relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="signage relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-paper bg-asphalt text-2xl font-extrabold text-sarson">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-1.5 text-ink-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </Container>
    </section>
  );
}
