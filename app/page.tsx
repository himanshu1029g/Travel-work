import { pageMetadata, localBusinessJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { CityTicker } from "@/components/sections/CityTicker";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { FleetPreview } from "@/components/sections/FleetPreview";
import { FareTeaser } from "@/components/sections/FareTeaser";
import { PopularRoutes } from "@/components/sections/PopularRoutes";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Stats } from "@/components/sections/Stats";
import { Reviews } from "@/components/sections/Reviews";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { CTA } from "@/components/sections/CTA";
import { RoadStrip } from "@/components/motion/RoadStrip";

export const metadata = pageMetadata({
  title: "Taxi Service in Ludhiana | Sakshi Taxi Service, 24x7",
  description:
    "Outstation taxi and airport transfers from Ludhiana. One-way and round trips in clean AC cabs with experienced drivers, clear fares. Book on WhatsApp 24x7.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Hero />
      <CityTicker />
      <Services />
      <WhyUs />
      <FleetPreview />
      <FareTeaser />
      <RoadStrip label="Next stop: your destination" />
      <PopularRoutes />
      <HowItWorks />
      <Stats />
      <Reviews />
      <FaqPreview />
      <CTA />
    </>
  );
}
