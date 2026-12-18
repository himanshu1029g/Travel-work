"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Minus, Plus, ShieldCheck } from "lucide-react";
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
  dismissKeyboardOnEnter,
  fieldAria,
  focusField,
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
export function QuickBooking({
  placeSuggestions,
  header,
}: {
  placeSuggestions: string[];
  /** Optional title block shown on the left of the trip-type pills. */
  header?: ReactNode;
}) {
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

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e: Errors = {};
    if (v.name.trim() && !isValidPersonName(v.name)) e.name = "Use letters only for your name.";
    if (!v.from.trim()) e.from = "Where should we pick you up?";
    if (!v.to.trim()) e.to = "Where are you going?";
    if (!v.date) e.date = "Choose a date.";
    else if (!isValidISODate(v.date)) e.date = "Choose a valid date.";
    else if (today && v.date < today) e.date = "The date cannot be in the past.";
    if (more && v.time && !isValidTime(v.time)) e.time = "Enter a valid time in 24-hour format, e.g. 08:30.";
    if (!v.vehicle) e.vehicle = "Choose a vehicle.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      focusField(document.getElementById(ids(first)));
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
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Quick booking" className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {header}
        <TripTypeTabs name={ids("trip")} value={trip} onChange={setTrip} variant="pill" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-start lg:gap-3">
        <Field id={ids("from")} label="From" error={errors.from}>
          <PlaceAutocomplete
            id={ids("from")}
            value={v.from}
            suggestions={placeSuggestions}
            error={errors.from}
            onChange={(value) => set("from", value)}
          />
        </Field>
        <Field id={ids("to")} label={trip === "airport" ? "To (airport or address)" : "To"} error={errors.to}>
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
            placeholder="Choose a car"
            error={errors.vehicle}
            onChange={(value) => set("vehicle", value)}
          />
        </Field>
        <div className="sm:col-span-2 lg:col-span-1">
          {/* Spacer matches the field label height so the button lines up with the inputs. */}
          <span aria-hidden="true" className="mb-1.5 hidden h-5 lg:block" />
          <button
            type="submit"
            className={buttonClass(
              "whatsapp",
              "md",
              "w-full whitespace-nowrap shadow-[0_8px_20px_-8px_rgb(37_211_102/0.7)] hover:-translate-y-px lg:px-6",
            )}
          >
            <WhatsAppIcon className="size-5" /> Get quote
          </button>
        </div>
      </div>

      <div id={ids("more")} hidden={!more} className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <Field id={ids("name")} label="Your name" optional>
          <input
            {...aria("name")}
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="done"
            onKeyDown={dismissKeyboardOnEnter}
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
            enterKeyHint="done"
            onKeyDown={dismissKeyboardOnEnter}
            className={inputClass}
            value={v.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-1 border-t border-paper-2 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <button
          type="button"
          onClick={() => setMore((m) => !m)}
          aria-expanded={more}
          aria-controls={ids("more")}
          className="-ml-1 inline-flex min-h-11 items-center gap-1.5 self-start rounded-lg px-1 text-sm font-semibold text-sign underline-offset-4 hover:underline sm:self-auto"
        >
          {more ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
          {more ? "Hide extra details" : "Add name, pickup time or notes"}
        </button>
        <p className="flex items-center gap-2 text-sm text-ink-muted">
          <ShieldCheck className="size-4 shrink-0 text-sign" aria-hidden="true" />
          WhatsApp opens with your message ready. Just tap Send.
        </p>
      </div>
    </form>
  );
}
