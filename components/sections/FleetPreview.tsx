import Link from "next/link";
import { fleet } from "@/data/fleet";
import { rates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { ScreenHeading, screenClass } from "./ScreenHeading";
import { FleetShowcase, type ShowcaseCar } from "./FleetShowcase";

/** Plain, serialisable car data for the client showcase (keeps the data modules on the server). */
const cars: ShowcaseCar[] = fleet.map((v) => {
  const rate = rates[v.id];
  return {
    id: v.id,
    name: v.name,
    category: v.category,
    seats: v.seatOptions ? v.seatOptions.join(" / ") : String(v.seats),
    luggage: v.luggage,
    ac: v.ac,
    fuel: v.fuel,
    bestFor: v.bestFor,
    image: v.image,
    imageAlt: v.imageAlt,
    perKm: formatINR(rate.perKm),
    minFare: rate.minFare === null ? null : formatINR(rate.minFare),
  };
});

/**
 * Home "screen" 03: a vehicle picker. A list on the left (a swipe row on phones) and a large
 * photo "stage" on the right that follows the car you point at.
 */
export function FleetPreview() {
  return (
    <section aria-labelledby="fleet-title" className="relative bg-paper">
      <Container className={screenClass}>
        <ScreenHeading
          index="03"
          label="Our fleet"
          id="fleet-title"
          title="The right car for every group"
          intro="Two people with a briefcase or twenty with suitcases: pick by seats and luggage."
          link={{ href: "/fleet/", label: `See all ${fleet.length} vehicles` }}
        />
        <FleetShowcase cars={cars} initialId="sedan" />
        <p className="mt-1 text-xs lg:mt-3 text-ink-muted">
          <Link href="/fleet/#photo-credits" className="inline-flex min-h-11 items-center underline underline-offset-2 lg:inline lg:min-h-0 hover:text-asphalt">
            Photo credits
          </Link>
        </p>
      </Container>
    </section>
  );
}
