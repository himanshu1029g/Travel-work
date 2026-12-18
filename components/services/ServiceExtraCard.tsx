import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/data/services";
import type { Vehicle } from "@/data/fleet";
import { rates } from "@/data/fares";
import { formatINR } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { IconByKey } from "@/components/ui/IconByKey";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * A secondary service (corporate, wedding, group travel) as a compact, equal-height card:
 * icon tile + title, a one-line summary, a short checklist, the cars we usually send as chips,
 * and a footer row (starting per-km rate, Book, WhatsApp) pinned to the bottom of the card.
 * The card's wrapper carries the `#service-id` anchor.
 */
export function ServiceExtraCard({ service, cars, featured = false }: { service: Service; cars: Vehicle[]; featured?: boolean }) {
  const from = cars.length ? Math.min(...cars.map((v) => rates[v.id]?.perKm ?? Infinity)) : undefined;
  const hasFrom = from !== undefined && Number.isFinite(from);
  const muted = featured ? "text-on-dark-muted" : "text-ink-muted";

  return (
    <article
      aria-labelledby={`${service.id}-title`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 sm:p-6 ${
        featured
          ? "on-dark bg-asphalt text-paper shadow-[var(--shadow-lift)] ring-1 ring-asphalt-2"
          : "border border-paper-2 bg-milestone shadow-[var(--shadow-stone)] hover:border-sarson/60 hover:shadow-[var(--shadow-lift)]"
      }`}
    >
      {/* thin painted cap on the featured card, like a milestone's yellow top */}
      {featured && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-sarson" />}

      <header className="flex items-center gap-3.5">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-2xl text-asphalt transition-transform duration-300 group-hover:-rotate-6 ${
            featured ? "bg-sarson" : "bg-sarson-soft"
          }`}
        >
          <IconByKey name={service.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className={`truncate text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.7rem] lg:tracking-[0.16em] ${featured ? "text-sarson" : "text-sign"}`}>
            {service.kicker}
          </p>
          <h3 id={`${service.id}-title`} className="text-xl font-extrabold leading-tight">
            {service.title}
          </h3>
        </div>
      </header>

      <p className={`mt-3 text-[0.95rem] leading-snug lg:line-clamp-2 md:min-h-[2lh] ${muted}`}>{service.short}</p>

      <ul className={`mt-3.5 space-y-1.5 ${cars.length ? "" : "mb-5"}`}>
        {service.points.map((p) => (
          <li key={p} className="flex items-center gap-2 text-sm font-medium">
            <Check className={`size-4 shrink-0 ${featured ? "text-sarson" : "text-sign"}`} aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>

      {cars.length > 0 && (
        <div className="mb-5 mt-3.5 flex flex-col gap-1.5 lg:flex-row lg:items-start lg:gap-2">
          <span className={`shrink-0 text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:mt-1.5 lg:text-[0.65rem] lg:tracking-[0.14em] ${muted}`}>Cars we send</span>
          <ul className="flex flex-wrap gap-2 lg:gap-1.5">
            {cars.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/fleet/#${v.id}`}
                  className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold lg:min-h-7 lg:px-2.5 lg:text-xs transition-colors duration-200 ${
                    featured
                      ? "bg-asphalt-2 text-paper hover:bg-sarson hover:text-asphalt"
                      : "bg-paper-2/70 text-asphalt hover:bg-sarson-soft"
                  }`}
                >
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={`mt-auto flex items-center gap-2 border-t pt-4 ${featured ? "border-asphalt-2" : "border-paper-2"}`}>
        {hasFrom && (
          <p className="mr-auto leading-none">
            <span className={`block text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.65rem] lg:tracking-[0.16em] ${muted}`}>From</span>
            <span className={`signage text-xl font-extrabold tabular-nums ${featured ? "text-sarson" : "text-asphalt"}`}>
              {formatINR(from)}
            </span>
            <span className={`text-sm ${muted}`}>/km</span>
          </p>
        )}
        <Link
          href={`/book/?trip=${service.tripType}`}
          aria-label={`Book ${service.title.toLowerCase()}`}
          className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[.97] ${
            hasFrom ? "" : "flex-1"
          } ${featured ? "bg-sarson text-asphalt hover:bg-[#ffc21a]" : "bg-asphalt text-paper hover:bg-asphalt-2"}`}
        >
          Book now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <a
          href={waLink(service.waText)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${service.title.toLowerCase()} on WhatsApp`}
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-whatsapp text-asphalt transition-colors duration-200 hover:bg-[#3ee07a]"
        >
          <WhatsAppIcon className="size-5" />
        </a>
      </div>
    </article>
  );
}
