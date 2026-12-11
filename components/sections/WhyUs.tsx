import { whyUs } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconByKey } from "@/components/ui/IconByKey";

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="on-dark relative overflow-hidden bg-asphalt py-16 text-paper sm:py-24">
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0" />
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            tone="dark"
            eyebrow="Why Sakshi"
            title="Bharosa, kilometre after kilometre"
            intro="We are a Ludhiana business. Our reputation travels with every car we send, so we keep it simple: be on time, be honest, be kind."
          />
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-asphalt-2 sm:grid-cols-2">
          {whyUs.map((w) => (
            <li key={w.title} className="reveal bg-asphalt p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-sarson text-asphalt">
                <IconByKey name={w.icon} className="size-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-paper">{w.title}</h3>
              <p className="mt-2 text-on-dark-muted">{w.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
