"use client";

import { useEffect, useState, type ReactNode } from "react";

export type FleetGroup = { id: string; label: string; hint: string };
export type FleetItem = { id: string; group: string; node: ReactNode };

/**
 * Filter chips (All / Cars / MUV & SUV / Group vans) over a grid of server-rendered vehicle cards.
 * Cards are only hidden, never unmounted, so every vehicle stays in the HTML and `#vehicle-id`
 * anchors keep working.
 */
export function FleetExplorer({ groups, items }: { groups: FleetGroup[]; items: FleetItem[] }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items.length : items.filter((i) => i.group === active).length;
  // A link to /fleet/#vehicle-id (e.g. from the guide below) should never land on a hidden card.
  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!items.some((i) => i.id === id)) return;
      setActive("all");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [items]);

  const chips = [{ id: "all", label: "All vehicles", hint: String(items.length) }, ...groups];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter vehicles by group size" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {chips.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(c.id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                  on
                    ? "border-asphalt bg-asphalt text-paper"
                    : "border-paper-2 bg-milestone text-asphalt hover:border-asphalt"
                }`}
              >
                {c.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                    on ? "bg-sarson text-asphalt" : "bg-paper-2 text-ink-muted"
                  }`}
                >
                  {c.hint}
                </span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="shrink-0 text-sm text-ink-muted">
          Showing {shown} of {items.length}
        </p>
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li
            key={item.id}
            id={item.id}
            hidden={active !== "all" && item.group !== active}
            className="scroll-mt-28"
          >
            {item.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
