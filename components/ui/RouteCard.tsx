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
      className={`group flex h-full flex-col rounded-2xl border p-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-5 ${
        painted ? "border-sarson bg-sarson" : "border-paper-2 bg-milestone shadow-[var(--shadow-stone)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3 pb-4">
        <div className="min-w-0">
          <p className={`flex items-center gap-1.5 text-sm font-semibold ${muted}`}>
            {r.airport && <Plane className="size-4" aria-hidden="true" />}
            {r.from} to
          </p>
          <H className="signage mt-1 text-[1.75rem] font-extrabold leading-none text-asphalt">{r.to}</H>
        </div>
        <ArrowUpRight
          className="size-5 shrink-0 text-asphalt transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <div className={`mb-3 mt-auto border-t-2 border-dashed ${painted ? "border-asphalt/30" : "border-paper-2"}`} aria-hidden="true" />
      <div className="flex items-end justify-between gap-3">
        <span className={`text-sm leading-snug ${muted}`}>
          <span className="block font-bold text-asphalt">{r.km} km</span>
          {r.time}
        </span>
        <span className="text-right">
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
