import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { legalNav, site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { buttonClass } from "./Button";
import { Container } from "./Container";
import { WhatsAppIcon } from "./Icons";
import { PageHeader } from "./PageHeader";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Shared shell for the legal pages: contents and help on the left, numbered sections on the right. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  const others = legalNav.filter((l) => l.href !== path);
  return (
    <>
      <PageHeader crumbs={[{ name: title, path }]} title={title} intro={`Last updated: ${updated}`} />
      <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <aside className="space-y-5 max-lg:order-last lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page" className="max-lg:hidden">
            <h2 className="font-sans text-sm font-bold text-asphalt [font-stretch:100%]">On this page</h2>
            <ol className="mt-2 border-l-2 border-paper-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-0.5 flex min-h-10 items-center border-l-2 border-transparent pl-4 text-[0.95rem] text-ink-muted transition-colors duration-150 hover:border-sarson hover:text-asphalt"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="on-dark rounded-3xl bg-asphalt p-5 text-paper">
            <p className="text-lg font-bold">Have a question?</p>
            <p className="mt-1 text-sm text-on-dark-muted">{site.hours.display}</p>
            <div className="mt-4 grid gap-2">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md")}>
                <WhatsAppIcon className="size-5" /> WhatsApp us
              </a>
              <a href={telLink} className={buttonClass("outline-light", "md")}>
                <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
              </a>
            </div>
          </div>

          {others.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-sign underline-offset-4 hover:underline"
            >
              {l.label}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </aside>

        <article className="rounded-3xl border border-paper-2 bg-milestone p-5 sm:p-8 lg:p-10">
          <p className="max-w-2xl text-lg text-asphalt">{intro}</p>
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-7 scroll-mt-24 border-t border-paper-2 pt-7">
              <h2 id={`${s.id}-title`} className="text-2xl font-extrabold text-asphalt">
                {s.title}
              </h2>
              <div className="mt-3 max-w-2xl space-y-3 break-words text-ink-muted [&_a]:font-semibold [&_a]:text-sign [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_li]:marker:text-sarson-deep [&_ul]:space-y-2">
                {s.body}
              </div>
            </section>
          ))}
        </article>
      </Container>
    </>
  );
}
