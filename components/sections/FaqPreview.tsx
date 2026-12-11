import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeFaqs } from "@/data/faqs";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

export function FaqPreview() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-paper-2 bg-milestone/60 py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="Questions"
            title="Before you book"
            intro="Short answers to what riders ask us most."
          />
          <Link href="/faq/" className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline">
            Read all FAQs <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <Accordion items={homeFaqs} />
      </Container>
    </section>
  );
}
