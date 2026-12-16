import { CheckCircle2 } from "lucide-react";
import { driverStandards, values } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroIllustration } from "@/components/sections/HeroIllustration";
import { Stats } from "@/components/sections/Stats";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "About Us: A Ludhiana Outstation & Airport Taxi Service",
  description:
    "Sakshi Taxi Service is a family-run Ludhiana cab service built on punctuality, clean cars, honest fares and highway know-how. Meet our standards.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About", path: "/about/" }]}
        eyebrow="About us"
        title="A Ludhiana taxi service, run like a family business"
        intro="Because that is what we are. Our name is on every car we send, so we treat every ride like we are driving our own family."
      />

      {/* PLACEHOLDER story copy — replace with the owner's real story */}
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4 text-lg text-ink-muted">
          <h2 className="text-3xl font-extrabold text-asphalt sm:text-4xl">Our story</h2>
          <p>
            Sakshi Taxi Service started with one car and one promise: be at the door on time. Ludhiana families needed
            someone dependable for the early-morning airport run, the hospital visit in Chandigarh, the wedding guests
            arriving at the station. We became that someone.
          </p>
          <p>
            Today we run a fleet from hatchbacks to 25-seat Tempo Travellers, but the way we work has not changed. You call or
            WhatsApp, a real person from Ludhiana answers, and the fare you agree on is the fare you pay.
          </p>
          <p className="font-semibold text-asphalt">
            Simple. Honest. <span lang="pa">ਭਰੋਸੇਯੋਗ</span> (reliable).
          </p>
          <p className="text-sm">[Placeholder story. Replace with the owner&rsquo;s own words.]</p>
        </div>
        <HeroIllustration className="mx-auto h-auto w-full max-w-lg" />
      </Container>

      <section aria-labelledby="values-title" className="border-y border-paper-2 bg-milestone py-14 sm:py-20">
        <Container>
          <SectionHeading id="values-title" eyebrow="What we stand for" title="Four promises on every trip" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="reveal rounded-2xl border border-paper-2 bg-paper/50 p-6">
                <p className="signage text-5xl font-extrabold text-sarson-deep" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3 className="mt-3 text-2xl font-extrabold">{v.title}</h3>
                <p className="mt-2 text-ink-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Stats />

      <section aria-labelledby="drivers-title" className="on-dark bg-asphalt py-14 text-paper sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="drivers-title"
            tone="dark"
            eyebrow="Driver standards"
            title="Who will be behind the wheel"
            intro="We only send drivers we would trust with our own parents."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {driverStandards.map((d) => (
              <li key={d} className="flex gap-3 rounded-2xl bg-asphalt-2 p-5">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sarson" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTA />
    </>
  );
}
