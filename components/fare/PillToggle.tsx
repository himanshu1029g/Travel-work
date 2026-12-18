"use client";

import type { LucideIcon } from "lucide-react";

export type PillOption<T extends string> = { value: T; label: string; Icon?: LucideIcon };

/**
 * Compact pill switch on native radios (arrow keys + screen readers work out of the box).
 * Same look as the home search widget's trip-type pills.
 */
export function PillToggle<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  showLegend = false,
  className = "",
}: {
  legend: string;
  name: string;
  options: PillOption<T>[];
  value: T;
  onChange: (v: T) => void;
  /** Show the legend as a visible label above the pills (otherwise screen-reader only). */
  showLegend?: boolean;
  className?: string;
}) {
  return (
    <fieldset className={`min-w-0 ${className}`}>
      <legend className={showLegend ? "mb-1.5 text-sm font-semibold text-asphalt" : "sr-only"}>{legend}</legend>
      <div
        className="grid w-full gap-1 rounded-full border border-paper-2 bg-paper p-1"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map(({ value: v, label, Icon }) => {
          const id = `${name}-${v}`;
          return (
            <div key={v} className="min-w-0">
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={value === v}
                onChange={() => onChange(v)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-sm font-semibold text-ink-muted transition-[background-color,color,box-shadow] duration-150 hover:text-asphalt peer-checked:bg-asphalt peer-checked:text-paper peer-checked:hover:text-paper peer-checked:shadow-[0_4px_12px_-4px_rgb(23_25_30/0.45)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign peer-checked:[&>svg]:text-sarson"
              >
                {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
                {label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
