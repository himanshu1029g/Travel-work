import { getRoute, popularRouteSlugs, routeHubs, routes } from "@/data/routes";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FeaturedRoutes } from "@/components/routes/FeaturedRoutes";
import { RoutesExplorer } from "@/components/routes/RoutesExplorer";
import { toSummary } from "@/components/routes/summary";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Outstation Taxi Routes & One-Way Fares",
  description: `${routes.length} one-way taxi routes from Ludhiana, Delhi, Chandigarh and all over Punjab to the hills, J&K, Rajasthan, UP and airports. Distance, time and fares.`,
  path: "/routes/",
});

const summaries = routes.map(toSummary);
const popular = popularRouteSlugs.map(getRoute).filter((r) => r !== undefined);
const hubsInUse = routeHubs.filter((h) => routes.some((r) => r.hub === h));

export default function RoutesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Outstation and airport taxi routes",
          numberOfItems: routes.length,
          itemListElement: routes.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${r.from} to ${r.to} taxi`,
            url: absoluteUrl(`/routes/${r.slug}/`),
          })),
        }}
      />
      {/* Without JavaScript the finder cannot work, so show every row instead */}
      <noscript>
        <style>{"[data-route-row]{display:block!important}[data-route-toggle],[data-js-only]{display:none!important}"}</style>
      </noscript>
      <PageHeader
        crumbs={[{ name: "Routes", path: "/routes/" }]}
        eyebrow="Routes"
        title="Outstation taxi routes"
        intro="Ludhiana is our home, but we drive all over Punjab, Himachal, J&K, Delhi, Rajasthan and UP. Type a city to see the distance, drive time and fare."
      />
      <RoutesExplorer routes={summaries} hubs={hubsInUse} featured={<FeaturedRoutes routes={popular} />} />
      <CTA title="Going somewhere not listed?" text="We drive anywhere in North India. Send us your route and get a quote on WhatsApp." />
    </>
  );
}
