import { routeHubs, routes } from "@/data/routes";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { RouteCard } from "@/components/ui/RouteCard";
import { RouteFilter } from "@/components/routes/RouteFilter";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Outstation Taxi Routes from Ludhiana",
  description:
    "One way and round trip taxi routes from Ludhiana to Chandigarh, Delhi, Amritsar, Jalandhar, Jammu, Shimla, Manali and airports. Distance, time and fares.",
  path: "/routes/",
});

export default function RoutesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Routes", path: "/routes/" }]}
        eyebrow="Routes"
        title="Outstation taxi routes"
        intro="Ludhiana is our home, but we drive all over Punjab, Himachal, J&K and Delhi. Pick a route for distance, road notes and a fare table."
      />
      <Container className="py-12 sm:py-16">
        <RouteFilter total={routes.length} />
        <div className="mt-12 space-y-14">
          {routeHubs.map((hub) => {
            const list = routes.filter((r) => r.hub === hub);
            if (list.length === 0) return null;
            return (
              <section key={hub} data-route-group aria-labelledby={`hub-${hub}`}>
                <h2 id={`hub-${hub}`} className="flex items-center gap-3 text-3xl font-extrabold sm:text-4xl">
                  <span aria-hidden="true" className="h-2 w-8 rounded-full bg-sarson" />
                  From {hub}
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
                  {list.map((r) => (
                    <li key={r.slug} data-route-card data-search={`${r.from} ${r.to} ${r.summary}`.toLowerCase()}>
                      <RouteCard route={r} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Container>
      <CTA title="Going somewhere not listed?" text="We drive anywhere in North India. Send us your route and get a quote on WhatsApp." />
    </>
  );
}
