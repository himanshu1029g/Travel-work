"use client";

import { Check, Users } from "lucide-react";
import { rates } from "@/data/fares";
import { getVehicle, type VehicleId } from "@/data/fleet";
import { formatINR } from "@/lib/format";

/** "Innova Crysta (6 to 7 seats)" → "Innova Crysta" */
export const shortVehicleName = (id: VehicleId) => getVehicle(id)?.label.replace(/\s*\(.*\)\s*$/, "") ?? id;

/** Vehicle chooser as a grid of radio cards: short name, seats and per-km rate. */
export function VehiclePicker({
  name,
  vehicles,
  value,
  onChange,
  fixedFareFor,
}: {
  name: string;
  vehicles: VehicleId[];
  value: VehicleId;
  onChange: (v: VehicleId) => void;
  /** Vehicles that have a fixed fare on the chosen route (gets a small tag). */
  fixedFareFor?: (id: VehicleId) => boolean;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-sm font-semibold text-asphalt">Vehicle</legend>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 [&>:last-child:nth-child(odd)]:col-span-2">
        {vehicles.map((id) => {
          const v = getVehicle(id);
          const seats = v?.seatOptions?.length ? `${Math.min(...v.seatOptions)}+` : String(v?.seats ?? "");
          const inputId = `${name}-${id}`;
          const fixed = fixedFareFor?.(id);
          return (
            <div key={id} className="min-w-0">
              <input
                type="radio"
                id={inputId}
                name={name}
                value={id}
                checked={value === id}
                onChange={() => onChange(id)}
                className="peer sr-only"
              />
              <label
                htmlFor={inputId}
                className="relative flex h-full min-h-11 cursor-pointer flex-col rounded-2xl border-[1.5px] border-paper-2 bg-milestone px-2.5 py-2.5 transition-[border-color,background-color,box-shadow] duration-150 hover:border-asphalt-3/40 peer-checked:border-asphalt peer-checked:hover:border-asphalt peer-checked:bg-sarson-soft/60 peer-checked:shadow-[0_6px_16px_-10px_rgb(23_25_30/0.5)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign peer-checked:[&_[data-tick]]:opacity-100 sm:px-3"
              >
                <span
                  data-tick
                  aria-hidden="true"
                  className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-asphalt text-sarson opacity-0 transition-opacity duration-150"
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="pr-5 text-sm font-bold text-asphalt leading-snug">{shortVehicleName(id)}</span>
                {/* narrow phones have no room for seats and rate on one line */}
                <span className="mt-0.5 flex items-center justify-between gap-2 text-xs text-ink-muted max-[25rem]:flex-col max-[25rem]:items-start max-[25rem]:gap-0.5">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Users className="size-3.5 shrink-0" aria-hidden="true" />
                    {seats} seats
                  </span>
                  <span className="font-semibold tabular-nums text-asphalt">{formatINR(rates[id].perKm)}/km</span>
                </span>
                {fixed && (
                  <span className="mt-1 self-start rounded-full bg-sign-soft px-1.5 py-px text-[0.75rem] font-bold uppercase tracking-wide text-sign lg:text-[0.65rem]">
                    Fixed fare
                  </span>
                )}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
