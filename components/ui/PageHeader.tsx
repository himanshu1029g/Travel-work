import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/**
 * Inner-page header: visible breadcrumb + BreadcrumbList JSON-LD, the page's single H1, and intro.
 * `crumbs` should NOT include Home (it is added automatically).
 */
export function PageHeader({
  crumbs,
  title,
  intro,
  eyebrow,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  children?: ReactNode;
}) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="on-dark relative overflow-hidden bg-asphalt text-paper">
      <JsonLd data={breadcrumbJsonLd(all)} />
      {/* road edge + lane dashes at the bottom */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-asphalt-2" />
      <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-6 opacity-80" />
      <Container className="relative pb-16 pt-8 sm:pb-20 sm:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-on-dark-muted">
            {all.map((c, i) => {
              const last = i === all.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1">
                  {last ? (
                    <span aria-current="page" className="font-semibold text-paper">
                      {c.name}
                    </span>
                  ) : (
                    <>
                      <Link href={c.path} className="rounded px-0.5 py-2 underline-offset-4 hover:text-sarson hover:underline">
                        {c.name}
                      </Link>
                      <ChevronRight aria-hidden="true" className="size-3.5" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-sarson">{eyebrow}</p>
          )}
          <h1 className="text-[2.4rem] font-extrabold leading-[1] sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg text-on-dark-muted">{intro}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
