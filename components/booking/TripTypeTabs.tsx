"use client";

import { ArrowLeftRight, MoveRight, Plane, type LucideIcon } from "lucide-react";
import { tripTypes, type TripType } from "@/lib/whatsapp";

const tripIcons: Record<TripType, LucideIcon> = {
  "one-way": MoveRight,
  airport: Plane,
  "round-trip": ArrowLeftRight,
};

/** Segmented control built on native radios: arrow keys + screen readers work out of the box. */
export function TripTypeTabs({
  name,
  value,
  onChange,
  tone = "light",
  variant = "segmented",
}: {
  name: string;
  value: TripType;
  onChange: (v: TripType) => void;
  tone?: "light" | "dark";
  /** "pill" is the compact, icon-led version used in the home page search widget. */
  variant?: "segmented" | "pill";
}) {
  const dark = tone === "dark";

  if (variant === "pill") {
    return (
      <fieldset className="min-w-0">
        <legend className="sr-only">Trip type</legend>
        <div className="grid w-full grid-cols-3 gap-1 rounded-full border border-paper-2 bg-paper p-1 sm:inline-flex sm:w-auto">
          {tripTypes.map((t) => {
            const id = `${name}-${t.value}`;
            const Icon = tripIcons[t.value];
            return (
              <div key={t.value} className="min-w-0">
                <input
                  type="radio"
                  id={id}
                  name={name}
                  value={t.value}
                  checked={value === t.value}
                  onChange={() => onChange(t.value)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id}
                  className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1 text-sm font-semibold text-ink-muted transition-[background-color,color,box-shadow] duration-150 hover:text-asphalt peer-checked:bg-asphalt peer-checked:text-paper peer-checked:hover:text-paper peer-checked:shadow-[0_4px_12px_-4px_rgb(23_25_30/0.45)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign sm:px-4 peer-checked:[&>svg]:text-sarson max-[410px]:[&>svg]:hidden"
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  {t.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return (
    <fieldset>
      <legend className={`mb-1.5 text-sm font-semibold ${dark ? "text-paper" : "text-asphalt"}`}>Trip type</legend>
      <div className={`grid grid-cols-3 gap-1 rounded-2xl p-1 ${dark ? "bg-asphalt-2" : "bg-paper-2"}`}>
        {tripTypes.map((t) => {
          const id = `${name}-${t.value}`;
          return (
            <div key={t.value}>
              <input
                type="radio"
                id={id}
                name={name}
                value={t.value}
                checked={value === t.value}
                onChange={() => onChange(t.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-2 text-sm font-semibold transition-colors duration-150 peer-checked:bg-sarson peer-checked:text-asphalt peer-checked:shadow-sm peer-checked:hover:bg-sarson peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign ${
                  dark ? "text-paper hover:bg-asphalt-3" : "text-asphalt hover:bg-milestone"
                }`}
              >
                {t.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
