import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reviews() {
  const hasSamples = reviews.some((r) => r.isSample);
  return (
    <section aria-labelledby="reviews-title" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="reviews-title"
          eyebrow="Riders say"
          title="Kind words from the road"
          intro={hasSamples ? "Sample reviews shown for layout. Real customer reviews coming soon." : undefined}
        />
        <ul className="rail mt-10 gap-5 sm:columns-2 lg:columns-3" aria-label="Reviews, swipe for more">
          {reviews.map((r) => (
            <li key={r.name} className="reveal break-inside-avoid sm:mb-5">
              <figure className="rounded-2xl border border-paper-2 bg-milestone p-6 shadow-[var(--shadow-stone)]">
                <div className="flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className={`size-4 ${i < r.rating ? "fill-sarson text-sarson-deep" : "text-paper-2"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-3 text-asphalt">
                  <p>“{r.text}”</p>
                </blockquote>
                <figcaption className="mt-4 border-t border-paper-2 pt-3 text-sm">
                  <span className="font-bold">{r.name}</span>
                  <span className="text-ink-muted">, {r.place}</span>
                  <span className="mt-0.5 block text-ink-muted">{r.trip}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
