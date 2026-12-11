import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fleet } from "@/data/fleet";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FleetCard } from "@/components/ui/FleetCard";

const preview = ["sedan", "ertiga", "innova-crysta", "tempo-traveller"];

export function FleetPreview() {
  return (
    <section aria-labelledby="fleet-title" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="fleet-title"
            eyebrow="Our fleet"
            title="The right car for every group"
            intro="Two people with a briefcase or twenty-five with suitcases, pick by seats and luggage."
          />
          <Link href="/fleet/" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
            See all {fleet.length} vehicles <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="rail mt-10 gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4" aria-label="Vehicles, swipe for more">
          {fleet
            .filter((f) => preview.includes(f.id))
            .map((f) => (
              <li key={f.id} className="reveal">
                <FleetCard vehicle={f} />
              </li>
            ))}
        </ul>
      </Container>
    </section>
  );
}
