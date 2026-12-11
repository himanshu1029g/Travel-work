"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { fleet } from "@/data/fleet";
import { buildBookingMessage, openWhatsApp, type TripType } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import {
  DatePicker,
  Dropdown,
  Field,
  PlaceAutocomplete,
  TimePicker,
  fieldAria,
  inputClass,
  isValidISODate,
  isValidPersonName,
  isValidTime,
  sanitizePersonName,
  useToday,
} from "./fields";
import { TripTypeTabs } from "./TripTypeTabs";

type Values = { from: string; to: string; date: string; vehicle: string; name: string; time: string; notes: string };
type Errors = Partial<Record<keyof Values, string>>;

/** Compact booking widget for the home page. */
export function QuickBooking({ placeSuggestions }: { placeSuggestions: string[] }) {
  const uid = useId().replace(/:/g, "");
  const ids = (k: string) => `qb-${uid}-${k}`;
  const [trip, setTrip] = useState<TripType>("one-way");
  const [v, setV] = useState<Values>({ from: "Ludhiana", to: "", date: "", vehicle: "", name: "", time: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [more, setMore] = useState(false);
  const today = useToday();
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Values, val: string) => {
    setV((c) => ({ ...c, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toOptional = trip === "local";

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e: Errors = {};
    if (v.name.trim() && !isValidPersonName(v.name)) e.name = "Use letters only for your name.";
    if (!v.from.trim()) e.from = "Where should we pick you up?";
    if (!toOptional && !v.to.trim()) e.to = "Where are you going?";
    if (!v.date) e.date = "Choose a date.";
    else if (!isValidISODate(v.date)) e.date = "Choose a valid date.";
    else if (today && v.date < today) e.date = "The date cannot be in the past.";
    if (more && v.time && !isValidTime(v.time)) e.time = "Enter a valid time in 24-hour format, e.g. 08:30.";
    if (!v.vehicle) e.vehicle = "Choose a vehicle.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(ids(first))?.focus();
      return;
    }
    openWhatsApp(
      buildBookingMessage({
        name: v.name,
        tripType: trip,
        pickup: v.from,
        drop: v.to,
        date: v.date,
        time: isValidTime(v.time) ? v.time : "",
        vehicle: v.vehicle,
        notes: v.notes,
      }),
    );
  }

  const aria = (k: keyof Values) => ({ ...fieldAria(ids(k), errors[k]), name: k });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Quick booking" className="space-y-4">
      <TripTypeTabs name={ids("trip")} value={trip} onChange={setTrip} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1fr_auto] lg:items-start">
        <Field id={ids("from")} label="From" error={errors.from}>
          <PlaceAutocomplete
            id={ids("from")}
            value={v.from}
            suggestions={placeSuggestions}
            error={errors.from}
            onChange={(value) => set("from", value)}
          />
        </Field>
        <Field id={ids("to")} label={trip === "airport" ? "To (airport or address)" : "To"} optional={toOptional} error={errors.to}>
          <PlaceAutocomplete
            id={ids("to")}
            value={v.to}
            suggestions={placeSuggestions}
            error={errors.to}
            placeholder={trip === "airport" ? "Chandigarh Airport" : "Chandigarh"}
            onChange={(value) => set("to", value)}
          />
        </Field>
        <Field id={ids("date")} label="Date" error={errors.date}>
          <DatePicker
            id={ids("date")}
            min={today || undefined}
            value={v.date}
            error={errors.date}
            onChange={(value) => set("date", value)}
          />
        </Field>
        <Field id={ids("vehicle")} label="Vehicle" error={errors.vehicle}>
          <Dropdown
            id={ids("vehicle")}
            name="vehicle"
            value={v.vehicle}
            options={[
              ...fleet.map((f) => ({ value: f.label, label: f.label })),
              { value: "Not sure, please suggest", label: "Not sure, suggest one" },
            ]}
            placeholder="Choose"
            error={errors.vehicle}
            onChange={(value) => set("vehicle", value)}
          />
        </Field>
        <div className="sm:col-span-2 lg:col-span-1 lg:pt-7">
          <button type="submit" className={buttonClass("whatsapp", "md", "w-full whitespace-nowrap")}>
            <WhatsAppIcon className="size-5" /> Get quote
          </button>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setMore((m) => !m)}
          aria-expanded={more}
          aria-controls={ids("more")}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-semibold text-sign underline-offset-4 hover:underline"
        >
          {more ? "Hide extra details" : "Add details (name, time, notes)"}
          <ChevronDown className={`size-4 transition-transform duration-200 ${more ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div id={ids("more")} hidden={!more} className="mt-3 grid gap-4 sm:grid-cols-3">
          <Field id={ids("name")} label="Your name" optional>
            <input
              {...aria("name")}
              type="text"
              autoComplete="name"
              maxLength={80}
              className={inputClass}
              value={v.name}
              onChange={(e) => set("name", sanitizePersonName(e.target.value))}
            />
          </Field>
          <Field
            id={ids("time")}
            label="Pickup time"
            optional
            error={errors.time}
            hint="Use 24-hour time, such as 08:30, or choose a suggestion."
          >
            <TimePicker
              id={ids("time")}
              value={v.time}
              error={errors.time}
              hint="hint"
              onChange={(value) => set("time", value)}
            />
          </Field>
          <Field id={ids("notes")} label="Notes" optional>
            <input
              {...aria("notes")}
              type="text"
              placeholder="Flight no., luggage, stops"
              className={inputClass}
              value={v.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
          </Field>
        </div>
      </div>
      <p className="text-sm text-ink-muted">WhatsApp will open with your message ready. Just tap Send.</p>
    </form>
  );
}
