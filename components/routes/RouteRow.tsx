import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { formatINR } from "@/lib/format";
import type { RouteSummary } from "./summary";

/**
 * One line of the departure board: km stone, from → to, fare and drive time. The whole line is the link.
 * `lead="from"` makes the starting city the large one, for lists where every trip ends in the same city.
 */
export function RouteRow({ route: r, lead = "to" }: { route: RouteSummary; lead?: "from" | "to" }) {
  const big = "signage block text-[1.05rem] min-[360px]:text-[1.15rem] min-[400px]:text-[1.3rem] font-extrabold leading-[1.05] text-asphalt";
  return (
    <Link
      href={`/routes/${r.slug}/`}
      className="group flex min-h-[4.25rem] items-center gap-3 px-3.5 py-2 min-[400px]:gap-3.5 min-[400px]:px-4 transition-colors duration-150 hover:bg-sarson-soft focus-visible:-outline-offset-4 sm:px-5"
    >
      {/* mini milestone */}
      <span className="flex w-11 shrink-0 flex-col overflow-hidden rounded-t-full rounded-b-md border border-paper-2 bg-paper text-center">
        <span aria-hidden="true" className="h-2.5 bg-sarson" />
        <span className="signage pt-1 text-lg font-extrabold leading-none tabular-nums">{r.km}</span>
        <span className="pb-1 text-xs font-bold uppercase leading-none tracking-[0.1em] lg:text-[0.62rem] text-ink-muted"> km</span>
      </span>

      <span className="min-w-0 flex-1">
        {lead === "from" ? (
          <>
            <span className={big}>{r.from}</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[0.8rem] leading-tight text-ink-muted">
              <ArrowRight className="size-3.5 text-sign" aria-hidden="true" />
              <span className="sr-only">to</span>
              {r.to}
              {r.airport && <Plane className="size-3.5 text-sign" aria-hidden="true" />}
            </span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-1.5 text-[0.8rem] leading-tight text-ink-muted">
              {r.from}
              <ArrowRight className="size-3.5 text-sign" aria-hidden="true" />
              <span className="sr-only">to</span>
              {r.airport && <Plane className="size-3.5 text-sign" aria-hidden="true" />}
            </span>
            <span className={`mt-0.5 ${big}`}>{r.to}</span>
          </>
        )}
      </span>

      <span className="shrink-0 text-right">
        {r.fare !== null ? (
          <span className="block leading-tight">
            <span className="text-xs text-ink-muted">from </span>
            <span className="text-[1.05rem] font-bold tabular-nums text-asphalt">{formatINR(r.fare)}</span>
          </span>
        ) : (
          <span className="block text-sm font-bold leading-tight text-sign">Ask for fare</span>
        )}
        <span className="block text-[0.8rem] leading-tight text-ink-muted">{r.time}</span>
      </span>
      <ArrowRight
        className="hidden size-4 shrink-0 text-asphalt-3/50 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-asphalt sm:block"
        aria-hidden="true"
      />
    </Link>
  );
}
