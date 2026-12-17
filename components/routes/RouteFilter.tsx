"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { inputClass } from "@/components/booking/fields";
import { waLink } from "@/lib/whatsapp";
import { site } from "@/data/site";

/**
 * Progressive enhancement: the full route list is server-rendered (good for SEO).
 * This box only hides non-matching cards (by their data-search text) on the client.
 */
export function RouteFilter({ total }: { total: number }) {
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(total);

  function apply(value: string) {
    setQ(value);
    const term = value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-route-card]").forEach((el) => {
      const match = !term || (el.dataset.search ?? "").includes(term);
      el.hidden = !match;
      if (match) count++;
    });
    document.querySelectorAll<HTMLElement>("[data-route-group]").forEach((g) => {
      g.hidden = g.querySelectorAll("[data-route-card]:not([hidden])").length === 0;
    });
    setShown(count);
  }

  return (
    <div className="rounded-2xl border border-paper-2 bg-milestone p-4 shadow-[var(--shadow-stone)] sm:p-5">
      <label htmlFor="route-search" className="mb-1.5 block text-sm font-semibold">
        Find a route
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
        <input
          id="route-search"
          type="search"
          placeholder="Type a city, e.g. Amritsar, Shimla, airport"
          className={`${inputClass} pl-11 pr-12`}
          value={q}
          onChange={(e) => apply(e.target.value)}
          aria-describedby="route-search-status"
        />
        {q && (
          <button
            type="button"
            onClick={() => apply("")}
            className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-ink-muted hover:text-asphalt"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Clear search</span>
          </button>
        )}
      </div>
      <p id="route-search-status" role="status" aria-live="polite" className="mt-2 text-sm text-ink-muted">
        {shown === 0 ? (
          <>
            No route matches “{q}”. We still go there!{" "}
            <a
              href={waLink(`Hello ${site.name}, I want a cab for: ${q}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sign underline underline-offset-4"
            >
              Ask on WhatsApp
            </a>
          </>
        ) : (
          `Showing ${shown} of ${total} routes`
        )}
      </p>
    </div>
  );
}
