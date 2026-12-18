import Link from "next/link";
import { MapPin } from "lucide-react";
import { routes } from "@/data/routes";

/** First 20 routes from Ludhiana, in the order of /content/routes.json. */
const items = routes.filter((r) => r.hub === "Ludhiana").slice(0, 20);

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((r) => (
        <li key={r.slug}>
          <Link
            href={`/routes/${r.slug}/`}
            tabIndex={hidden ? -1 : undefined}
            className="group inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-xl border border-paper/70 bg-sign py-1 pl-3.5 pr-1.5 text-paper shadow-[inset_0_0_0_2px_var(--color-sign)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#0d7d58]"
          >
            <span className="signage text-lg font-bold">{r.to}</span>
            <span className="rounded-lg bg-paper px-2 py-0.5 text-sm font-bold text-sign tabular-nums">{r.distanceKm} km</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * A slow-moving strip of green highway signs (pure CSS marquee) with a fixed "From Ludhiana" label.
 * Pauses on hover/focus and stops completely for reduced motion. The second copy is aria-hidden
 * and not focusable.
 */
export function CityTicker() {
  return (
    <section aria-label="Popular destinations from Ludhiana" className="ticker on-dark relative flex items-stretch overflow-hidden border-y border-asphalt-2 bg-asphalt">
      <div className="relative z-10 hidden shrink-0 items-center gap-3 border-r border-asphalt-2 bg-asphalt py-4 pl-6 pr-6 sm:flex lg:pl-8">
        <span className="grid size-9 place-items-center rounded-full bg-sarson text-asphalt">
          <MapPin className="size-4" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.75rem] font-bold uppercase tracking-[0.12em] lg:text-[0.7rem] lg:tracking-[0.18em] text-on-dark-muted">Starting from</span>
          <span className="signage block text-xl font-bold text-sarson">Ludhiana</span>
        </span>
      </div>
      <div className="min-w-0 flex-1 overflow-hidden py-3 sm:py-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="ticker-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
