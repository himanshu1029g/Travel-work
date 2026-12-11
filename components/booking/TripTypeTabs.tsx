"use client";

import { tripTypes, type TripType } from "@/lib/whatsapp";

/** Segmented control built on native radios: arrow keys + screen readers work out of the box. */
export function TripTypeTabs({
  name,
  value,
  onChange,
  tone = "light",
}: {
  name: string;
  value: TripType;
  onChange: (v: TripType) => void;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <fieldset>
      <legend className={`mb-1.5 text-sm font-semibold ${dark ? "text-paper" : "text-asphalt"}`}>Trip type</legend>
      <div className={`grid grid-cols-2 gap-1 rounded-2xl p-1 sm:grid-cols-4 ${dark ? "bg-asphalt-2" : "bg-paper-2"}`}>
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
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-3 text-sm font-semibold transition-colors duration-150 peer-checked:bg-sarson peer-checked:text-asphalt peer-checked:shadow-sm peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign ${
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
