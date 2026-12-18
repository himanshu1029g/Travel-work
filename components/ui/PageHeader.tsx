import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/**
 * Inner-page hero: dark asphalt band with a diagonal highway and a soft sarson glow,
 * visible breadcrumb + BreadcrumbList JSON-LD, the page's single H1, and intro.
 * `crumbs` should NOT include Home (it is added automatically).
 *
 * - `children` render under the intro (buttons, stat chips…), as before.
 * - `aside` (optional) sits in a right-hand column on large screens, e.g. a small fact card;
 *   `asideDesktopOnly` hides it below `lg` to keep the band short on phones.
 * - `watermark` (optional) is a quiet oversized word behind the band (e.g. Gurmukhi text).
 */
export function PageHeader({
  crumbs,
  title,
  intro,
  eyebrow,
  children,
  aside,
  asideDesktopOnly = false,
  watermark,
  watermarkLang,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  children?: ReactNode;
  aside?: ReactNode;
  asideDesktopOnly?: boolean;
  watermark?: string;
  watermarkLang?: string;
}) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-asphalt text-paper">
      <JsonLd data={breadcrumbJsonLd(all)} />

      {/* sarson glow, top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.16),transparent_62%)]"
      />
      {/* faint survey grid, fading out to the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgb(246_240_226/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(246_240_226/0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(90deg,transparent,black_55%)]"
      />
      {/* a highway crossing the band diagonally (desktop only) */}
      <div
        aria-hidden="true"
        data-parallax="-6"
        className="pointer-events-none absolute -top-24 right-[14%] -z-10 hidden h-[170%] w-36 rotate-[22deg] bg-asphalt-2/80 md:block"
      >
        <span className="absolute inset-y-0 left-2 w-px bg-paper/15" />
        <span className="absolute inset-y-0 right-2 w-px bg-paper/15" />
        <span
          data-lane-scrub="y"
          className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sarson)_0_30px,transparent_30px_56px)] opacity-60"
        />
      </div>
      {watermark && (
        <span
          aria-hidden="true"
          lang={watermarkLang}
          className="pointer-events-none absolute -bottom-10 right-4 -z-10 select-none whitespace-nowrap font-display text-[clamp(6rem,16vw,13rem)] font-extrabold leading-none text-paper/[0.04]"
        >
          {watermark}
        </span>
      )}

      {/* road edge + lane dashes at the bottom */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-asphalt-2" />
      <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 bottom-5 opacity-70" />

      <Container
        className={`relative pb-12 pt-5 sm:pb-16 sm:pt-8 lg:pb-[4.5rem] ${
          aside ? "lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-14 xl:grid-cols-[minmax(0,1fr)_22rem]" : ""
        }`}
      >
        <div className={aside ? "" : "max-w-4xl"}>
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex max-w-full items-center gap-x-1 rounded-full border border-asphalt-2 bg-asphalt-2/60 px-3 text-[0.82rem] text-on-dark-muted">
              {all.map((c, i) => {
                const last = i === all.length - 1;
                return (
                  <li key={c.path} className={`flex items-center gap-1 ${last ? "min-w-0" : "shrink-0"}`}>
                    {last ? (
                      <span aria-current="page" className="truncate py-1.5 font-semibold text-paper">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={c.path}
                          className="inline-flex items-center gap-1 rounded px-0.5 py-1.5 max-lg:min-h-11 underline-offset-4 transition-colors duration-200 hover:text-sarson hover:underline"
                        >
                          {i === 0 && <Home aria-hidden="true" className="size-3.5" />}
                          {c.name}
                        </Link>
                        <ChevronRight aria-hidden="true" className="size-3.5 text-asphalt-3" />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-5 sm:mt-8">
            {eyebrow && (
              <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-sarson">
                <span aria-hidden="true" className="inline-block h-0.5 w-8 rounded-full bg-sarson" />
                {eyebrow}
              </p>
            )}
            <h1 className="max-w-4xl text-balance text-[2.3rem] font-extrabold leading-[1.02] sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 max-w-2xl text-base text-on-dark-muted sm:text-lg">{intro}</p>
            )}
            {children}
          </div>
        </div>

        {aside && <div className={asideDesktopOnly ? "hidden lg:block" : "mt-8 lg:mt-0"}>{aside}</div>}
      </Container>
    </section>
  );
}
