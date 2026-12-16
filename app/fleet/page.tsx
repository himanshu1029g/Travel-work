import { fleet } from "@/data/fleet";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FleetCard } from "@/components/ui/FleetCard";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Our Fleet: Sedan, Ertiga, Innova, Tempo Traveller",
  description:
    "Choose your cab in Ludhiana: hatchback, sedan, Ertiga, Kia Carens, Innova Crysta, Tempo Traveller (12/17/25 seats) and Urbania on rent. Seats, luggage and rates.",
  path: "/fleet/",
});

export default function FleetPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Fleet", path: "/fleet/" }]}
        eyebrow="Our fleet"
        title="Cars for two, vans for twenty-five"
        intro="Every car is cleaned before each trip and comes with a driver who knows Punjab's roads. Pick by seats and luggage; we will suggest one if you are unsure."
      />
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fleet.map((v) => (
            <li key={v.id} id={v.id} className="scroll-mt-28">
              <FleetCard vehicle={v} detail="full" headingLevel="h2" />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink-muted">
          Illustrations shown; actual model and colour may vary. Per-km prices are the lowest rate for that car (outstation trips) and are placeholders.
          Tempo Traveller in 17 and 25 seats and Urbania in 17 seats are available on request.
        </p>
      </Container>
      <CTA title="Not sure which car fits?" text="Tell us how many people and bags. We will suggest the right car and send the fare." />
    </>
  );
}
