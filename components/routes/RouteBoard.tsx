"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { RouteRow } from "./RouteRow";
import type { RouteSummary } from "./summary";

/**
 * Two-column (one on phones) list of route rows that starts folded. Folded rows are only hidden
 * with CSS, so every route link is in the server-rendered HTML.
 */
export function RouteBoard({
  routes,
  limit,
  phoneLimit,
  noun = "routes",
  lead,
  onToggle,
}: {
  routes: RouteSummary[];
  /** Rows shown before "Show all" on large screens */
  limit: number;
  /** Rows shown before "Show all" below 1024px */
  phoneLimit: number;
  /** Used in the button: "Show all 22 {noun}" */
  noun?: string;
  /** Which city is the large one in each row */
  lead?: "from" | "to";
  onToggle?: () => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const n = routes.length;
  // Never fold away just one or two rows
  const desk = n <= limit + 2 ? n : limit;
  const phone = n <= phoneLimit + 1 ? n : phoneLimit;

  return (
    <div className="flex min-w-0 flex-col overflow-hidden">
      <ul id={id} className="-mb-px grid grid-cols-1 lg:grid-cols-2">
        {routes.map((r, i) => (
          <li
            key={r.slug}
            data-route-row
            className={`border-b border-paper-2 lg:odd:border-r ${
              open ? "" : i >= desk ? (i >= phone ? "hidden" : "lg:hidden") : i >= phone ? "max-lg:hidden" : ""
            }`}
          >
            <RouteRow route={r} lead={lead} />
          </li>
        ))}
      </ul>
      {(n > desk || n > phone) && (
        <button
          type="button"
          data-route-toggle
          aria-expanded={open}
          aria-controls={id}
          onClick={() => {
            setOpen(!open);
            onToggle?.();
          }}
          className={`relative mt-auto flex min-h-12 w-full items-center justify-center gap-2 border-t border-paper-2 bg-paper/60 text-sm font-bold text-sign transition-colors duration-150 hover:bg-sarson-soft focus-visible:-outline-offset-4 ${
            n > desk ? "" : "lg:hidden"
          }`}
        >
          {open ? "Show fewer" : `Show all ${n} ${noun}`}
          <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
