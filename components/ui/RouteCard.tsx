import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { RouteInfo } from "@/data/routes";

/** Route card shaped like a highway milestone: painted cap with destination, big km number. */
export function RouteCard({ route, headingLevel = "h3" }: { route: RouteInfo; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/routes/${route.slug}/`}
      className="group milestone flex h-full flex-col border border-paper-2 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="bg-sarson px-6 pb-3 pt-7 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-asphalt/75">From {route.from}</p>
        <H className="signage mt-1 text-2xl font-extrabold leading-none text-asphalt">{route.to}</H>
      </div>
      <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-4 text-center">
        <p className="signage text-5xl font-extrabold leading-none text-asphalt">
          {route.distanceKm}
          <span className="ml-1 text-xl text-ink-muted">km</span>
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-muted">
          <Clock className="size-4" aria-hidden="true" /> {route.time}
        </p>
        <p className="mt-3 text-sm text-ink-muted">{route.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-sign">
          {route.from} to {route.to} taxi
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
