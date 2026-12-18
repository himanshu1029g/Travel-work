import Link from "next/link";
import { ArrowUpRight, Plane } from "lucide-react";
import { formatINR } from "@/lib/format";
import type { RouteSummary } from "@/components/routes/summary";

/**
 * A route as a small travel ticket: from → to on top, a perforated line, then km, time and the
 * lowest one-way fare. `tone="sarson"` is the painted version for the one card that should stand out.
 */
export function RouteCard({
  route: r,
  tone = "light",
  headingLevel = "h3",
}: {
  route: RouteSummary;
  tone?: "light" | "sarson";
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const painted = tone === "sarson";
  const muted = painted ? "text-asphalt/80" : "text-ink-muted";
  return (
    <Link
      href={`/routes/${r.slug}/`}
      className={`group flex h-full flex-col rounded-2xl border p-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-5 ${
        painted ? "border-sarson bg-sarson" : "border-paper-2 bg-milestone shadow-[var(--shadow-stone)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3 pb-2.5 sm:pb-4">
        <div className="min-w-0">
          <p className={`flex items-center gap-1.5 text-[0.8rem] font-semibold max-sm:leading-snug sm:text-sm ${muted}`}>
            {r.airport && <Plane className="size-4" aria-hidden="true" />}
            {r.from} to
          </p>
          <H className="signage mt-1 text-[clamp(1.15rem,5.9vw,1.75rem)] font-extrabold leading-none text-asphalt">{r.to}</H>
        </div>
        <ArrowUpRight
          className="hidden size-5 shrink-0 text-asphalt transition-transform sm:block duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <div className={`mb-2 mt-auto border-t-2 sm:mb-3 border-dashed ${painted ? "border-asphalt/30" : "border-paper-2"}`} aria-hidden="true" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        <span className={`flex flex-wrap gap-x-1.5 text-[0.8rem] leading-snug sm:block sm:text-sm ${muted}`}>
          <span className="block font-bold text-asphalt">{r.km} km</span>
          {r.time}
        </span>
        <span className="sm:text-right">
          {r.fare !== null ? (
            <>
              <span className={`block text-xs leading-none ${muted}`}>One way from</span>
              <span className="signage mt-1 block text-2xl font-extrabold leading-none tabular-nums text-asphalt">{formatINR(r.fare)}</span>
            </>
          ) : (
            <span className="text-sm font-bold text-asphalt">Ask for fare</span>
          )}
        </span>
      </div>
    </Link>
  );
}
