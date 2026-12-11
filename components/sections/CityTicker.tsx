import Link from "next/link";
import { routes } from "@/data/routes";

/**
 * A slow-moving strip of highway signs (pure CSS marquee). Pauses on hover/focus and
 * stops completely for reduced motion. The second copy is aria-hidden and not focusable.
 */
const items = routes.filter((r) => r.hub === "Ludhiana");

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((r) => (
        <li key={r.slug}>
          <Link
            href={`/routes/${r.slug}/`}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-lg border-2 border-paper/80 bg-sign px-4 text-paper transition-colors hover:bg-[#0d7d58]"
          >
            <span className="signage text-lg font-bold">{r.to}</span>
            <span className="rounded bg-paper px-1.5 text-sm font-bold text-sign tabular-nums">{r.distanceKm} km</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CityTicker() {
  return (
    <section aria-label="Popular destinations from Ludhiana" className="ticker on-dark overflow-hidden bg-asphalt py-4">
      <div className="ticker-track">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
