"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CalendarCheck, CircleHelp, IndianRupee, Luggage, Plane, Plus, type LucideIcon } from "lucide-react";
import type { FaqTopic, FaqTopicIcon } from "./categories";

const icons: Record<FaqTopicIcon, LucideIcon> = {
  booking: CalendarCheck,
  fares: IndianRupee,
  trips: Plane,
  onboard: Luggage,
  more: CircleHelp,
};

/**
 * FAQ browser: topic tabs on the left (a swipeable chip row on phones), the chosen topic's
 * questions as a one-open-at-a-time accordion on the right, and `help` (a call / WhatsApp card)
 * under the tabs. Every answer stays in the HTML (inactive panels are only `hidden`), so
 * nothing is lost for search engines or no-JS visitors of the first topic.
 */
export function FaqExplorer({ topics, help, headingId }: { topics: FaqTopic[]; help?: ReactNode; headingId: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = topics.length - 1;
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[21rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-6">
      {/* Heading + topic tabs */}
      <div className="reveal min-w-0">
        <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-sign">
          <span className="signage text-base tracking-normal">01</span>
          <span aria-hidden="true" className="inline-block h-0.5 w-8 rounded-full bg-sarson" />
          Browse by topic
        </p>
        <h2 id={headingId} className="text-[1.9rem] font-extrabold leading-[1.05] text-asphalt sm:text-[2.2rem]">
          Answers, sorted for you
        </h2>

        <div
          role="tablist"
          aria-labelledby={headingId}
          onKeyDown={onKeyDown}
          className="relative -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:overflow-visible"
        >
          {topics.map((t, i) => {
            const Icon = icons[t.icon];
            const selected = i === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`group flex min-h-12 shrink-0 items-center gap-3 rounded-2xl border px-3 py-2 text-left transition-[background-color,border-color,box-shadow,color] duration-200 lg:w-full lg:px-3.5 lg:py-2.5 ${
                  selected
                    ? "border-asphalt bg-asphalt text-paper shadow-[var(--shadow-lift)]"
                    : "border-paper-2 bg-milestone text-asphalt hover:border-asphalt/25"
                }`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-200 ${
                    selected ? "bg-sarson text-asphalt" : "bg-sarson-soft text-asphalt group-hover:bg-sarson/60"
                  }`}
                >
                  <Icon className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block whitespace-nowrap text-[0.95rem] font-bold leading-tight lg:whitespace-normal">{t.label}</span>
                  <span className={`hidden text-xs leading-snug lg:block ${selected ? "text-on-dark-muted" : "text-ink-muted"}`}>
                    {t.blurb}
                  </span>
                </span>
                <span
                  className={`signage grid min-w-7 place-items-center rounded-full px-2 py-0.5 text-sm font-bold ${
                    selected ? "bg-paper/10 text-sarson" : "bg-paper-2 text-ink-muted"
                  }`}
                >
                  <span className="sr-only">, </span>
                  {t.items.length}
                  <span className="sr-only">{t.items.length === 1 ? " question" : " questions"}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panels: all rendered, only the active one visible */}
      <div className="reveal min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        {topics.map((t, i) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`${uid}-panel-${t.id}`}
            aria-labelledby={`${uid}-tab-${t.id}`}
            hidden={i !== active}
            tabIndex={0}
            className="rounded-[1.75rem] focus-visible:outline-offset-4"
          >
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-paper-2 pb-4">
              <div>
                <h3 className="text-2xl font-extrabold text-asphalt sm:text-[1.75rem]">{t.label}</h3>
                <p className="mt-1 text-[0.95rem] text-ink-muted">{t.blurb}</p>
              </div>
              <p aria-hidden="true" className="signage shrink-0 text-sm font-bold text-ink-muted">
                {String(i + 1).padStart(2, "0")} / {String(topics.length).padStart(2, "0")}
              </p>
            </div>

            <div className="accordion space-y-3">
              {t.items.map((item, j) => (
                <details
                  key={item.q}
                  name={`${uid}-faq-${t.id}`}
                  open={j === 0}
                  className="group rounded-2xl border border-paper-2 bg-milestone/70 transition-[background-color,border-color,box-shadow] duration-200 hover:border-asphalt/20 open:border-sarson/70 open:bg-milestone open:shadow-[var(--shadow-stone)]"
                >
                  <summary className="flex min-h-14 items-center gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-6 sm:py-4">
                    <span aria-hidden="true" className="signage w-7 shrink-0 text-xl font-extrabold text-sarson-deep">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <h4 className="flex-1 font-sans text-base font-semibold leading-snug [font-stretch:100%] sm:text-[1.05rem]">
                      {item.q}
                    </h4>
                    <span
                      aria-hidden="true"
                      className="accordion-icon grid size-8 shrink-0 place-items-center rounded-full bg-sarson-soft text-asphalt transition-[transform,background-color] duration-300 group-open:bg-sarson"
                    >
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <div className="px-4 pb-4 text-[0.95rem] leading-relaxed text-ink-muted sm:pb-5 sm:pl-[4.25rem] sm:pr-6">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Help card */}
      {help && <div className="reveal min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">{help}</div>}
    </div>
  );
}
