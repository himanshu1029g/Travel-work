import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { popularRouteSlugs, routes } from "@/data/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RouteCard } from "@/components/ui/RouteCard";

export function PopularRoutes() {
  const list = popularRouteSlugs.map((s) => routes.find((r) => r.slug === s)).filter((r) => r !== undefined);
  return (
    <section aria-labelledby="routes-title" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="routes-title"
            eyebrow="Popular routes"
            title="Where Ludhiana travels"
            intro="Every milestone below has its own page with distance, road notes and a fare table."
          />
          <Link href="/routes/" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
            All {routes.length} routes <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {list.map((r) => (
            <li key={r.slug} className="reveal">
              <RouteCard route={r} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
