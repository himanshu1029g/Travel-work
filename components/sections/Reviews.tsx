import { Quote, Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { Container } from "@/components/ui/Container";
import { ScreenHeading } from "./ScreenHeading";
import { ReviewsCarousel } from "./ReviewsCarousel";

export function Reviews() {
  const hasSamples = reviews.some((r) => r.isSample);
  return (
    <section
      aria-labelledby="reviews-title"
      className="on-dark relative overflow-hidden bg-asphalt py-12 text-paper sm:py-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center"
    >
      <div
        aria-hidden="true"
        data-parallax="-12"
        className="pointer-events-none absolute -right-40 -top-24 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.14),transparent_65%)]"
      />
      <Container className="relative">
        <ReviewsCarousel
          label="Reviews, scroll sideways for more"
          heading={
            <ScreenHeading
              id="reviews-title"
              tone="dark"
              index="07" label="Riders say" layout="stack"
              title="Kind words from the road"
              intro={hasSamples ? "Sample reviews shown for layout. Real customer reviews coming soon." : undefined}
            />
          }
        >
          {reviews.map((r) => (
            <li
              key={r.name}
              className="reveal w-[85%] flex-none snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <figure className="flex h-full flex-col rounded-3xl border border-asphalt-3/70 bg-asphalt-2 p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-sarson/60 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className={`size-4 ${i < r.rating ? "fill-sarson text-sarson" : "text-asphalt-3"}`}
                      />
                    ))}
                  </div>
                  <Quote className="size-8 fill-sarson/15 text-sarson/60" aria-hidden="true" />
                </div>
                <blockquote className="mt-3 flex-1 sm:mt-4 text-[1.02rem] leading-relaxed text-paper/90">
                  <p>&ldquo;{r.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 sm:mt-6 border-t border-asphalt-3/70 pt-4">
                  <span
                    aria-hidden="true"
                    className="signage grid size-11 shrink-0 place-items-center rounded-full bg-sarson text-lg font-extrabold text-asphalt"
                  >
                    {r.name.charAt(0)}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block font-bold text-paper">
                      {r.name}
                      <span className="font-normal text-on-dark-muted">, {r.place}</span>
                    </span>
                    <span className="block text-on-dark-muted lg:truncate">{r.trip}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ReviewsCarousel>
      </Container>
    </section>
  );
}
