"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { fleet } from "@/data/fleet";
import { buildBookingMessage, openWhatsApp, tripTypes, type TripType } from "@/lib/whatsapp";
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
  normaliseIndianMobile,
  readPrefill,
  sanitizePersonName,
  sanitizePhoneNumber,
  useToday,
} from "./fields";
import { TripTypeTabs } from "./TripTypeTabs";

type Values = {
  name: string;
  phone: string;
  tripType: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  vehicle: string;
  passengers: string;
  notes: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const initial: Values = {
  name: "",
  phone: "",
  tripType: "one-way",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  vehicle: "",
  passengers: "",
  notes: "",
};

/** Matches the <option value> used in the vehicle dropdown below. */
function vehicleOptionValue(id?: string, seats?: string) {
  const f = fleet.find((x) => x.id === id);
  if (!f) return "";
  if (!f.seatOptions) return f.label;
  const s = f.seatOptions.find((n) => String(n) === seats) ?? f.seats;
  return `${f.name} (${s} seats)`;
}

const passengerOptions = [...Array.from({ length: 11 }, (_, i) => String(i + 1)), "12+"];
const vehicleOptions = [
  ...fleet.flatMap((f) =>
    f.seatOptions
      ? f.seatOptions.map((seats) => ({
          value: `${f.name} (${seats} seats)`,
          label: `${f.name} (${seats} seats)`,
        }))
      : [{ value: f.label, label: f.label }],
  ),
  { value: "Not sure, please suggest", label: "Not sure, please suggest" },
];

/** Full booking form (/book/). Nothing is stored; submit opens WhatsApp with the message ready. */
export function BookingForm({ placeSuggestions }: { placeSuggestions: string[] }) {
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const today = useToday();
  const formRef = useRef<HTMLFormElement>(null);

  // Prefill from query string (?vehicle=sedan&trip=airport&from=Ludhiana&to=Chandigarh&notes=...)
  useEffect(() => {
    const p = readPrefill(["vehicle", "seats", "trip", "from", "to", "notes", "date"]);
    if (Object.keys(p).length === 0) return;
    const vehicle = vehicleOptionValue(p.vehicle, p.seats);
    const trip = tripTypes.find((t) => t.value === p.trip)?.value;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    setV((cur) => ({
      ...cur,
      vehicle: vehicle || cur.vehicle,
      tripType: trip ?? cur.tripType,
      pickup: p.from ?? cur.pickup,
      drop: p.to ?? cur.drop,
      notes: p.notes ?? cur.notes,
      date: p.date ?? cur.date,
    }));
  }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setV((cur) => ({ ...cur, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    setSent(false);
  };

  const dropOptional = v.tripType === "local";

  function validate(values: Values): Errors {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    else if (!isValidPersonName(values.name)) e.name = "Use letters only for your name.";
    if (!values.phone.trim()) e.phone = "Please enter your mobile number.";
    else if (!normaliseIndianMobile(values.phone)) e.phone = "Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.";
    if (!values.pickup.trim()) e.pickup = "Please enter the pickup location.";
    if (!dropOptional && !values.drop.trim()) e.drop = "Please enter the drop location.";
    if (!values.date) e.date = "Please choose a travel date.";
    else if (!isValidISODate(values.date)) e.date = "Please choose a valid travel date.";
    else if (today && values.date < today) e.date = "The date cannot be in the past.";
    if (!values.time) e.time = "Please choose a pickup time.";
    else if (!isValidTime(values.time)) e.time = "Enter a valid time in 24-hour format, e.g. 08:30.";
    if (!values.vehicle) e.vehicle = "Please choose a vehicle.";
    if (!values.passengers) e.passengers = "Please choose the number of passengers.";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    const phone = normaliseIndianMobile(v.phone) ?? v.phone;
    openWhatsApp(
      buildBookingMessage({
        ...v,
        phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
        tripType: v.tripType,
      }),
    );
    setSent(true);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="booking-note">
      {errorCount > 0 && (
        <p role="alert" className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-semibold text-danger">
          Please fix {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            {...fieldAria("name", errors.name)}
            type="text"
            autoComplete="name"
            className={inputClass}
            value={v.name}
            maxLength={80}
            onChange={(e) => set("name", sanitizePersonName(e.target.value))}
          />
        </Field>
        <Field id="phone" label="Mobile number" error={errors.phone} hint="10-digit mobile, we may call to confirm.">
          <input
            {...fieldAria("phone", errors.phone, "hint")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="98765 43210"
            className={inputClass}
            value={v.phone}
            onChange={(e) => set("phone", sanitizePhoneNumber(e.target.value))}
          />
        </Field>
      </div>

      <TripTypeTabs name="tripType" value={v.tripType} onChange={(t) => set("tripType", t)} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="pickup" label="Pickup location" error={errors.pickup}>
          <PlaceAutocomplete
            id="pickup"
            value={v.pickup}
            suggestions={placeSuggestions}
            error={errors.pickup}
            placeholder="e.g. Model Town, Ludhiana"
            onChange={(value) => set("pickup", value)}
          />
        </Field>
        <Field id="drop" label="Drop location" optional={dropOptional} error={errors.drop}>
          <PlaceAutocomplete
            id="drop"
            value={v.drop}
            suggestions={placeSuggestions}
            error={errors.drop}
            placeholder={v.tripType === "airport" ? "e.g. Chandigarh Airport" : "e.g. Chandigarh"}
            onChange={(value) => set("drop", value)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="date" label="Travel date" error={errors.date}>
          <DatePicker
            id="date"
            value={v.date}
            min={today || undefined}
            error={errors.date}
            onChange={(value) => set("date", value)}
          />
        </Field>
        <Field id="time" label="Pickup time" error={errors.time} hint="Use 24-hour time, such as 08:30, or choose a suggestion.">
          <TimePicker
            id="time"
            value={v.time}
            error={errors.time}
            hint="hint"
            onChange={(value) => set("time", value)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="vehicle" label="Vehicle" error={errors.vehicle}>
          <Dropdown
            id="vehicle"
            value={v.vehicle}
            options={vehicleOptions}
            placeholder="Choose a vehicle"
            error={errors.vehicle}
            onChange={(value) => set("vehicle", value)}
          />
        </Field>
        <Field id="passengers" label="Passengers" error={errors.passengers}>
          <Dropdown
            id="passengers"
            value={v.passengers}
            options={passengerOptions.map((option) => ({ value: option, label: option }))}
            placeholder="How many people?"
            error={errors.passengers}
            onChange={(value) => set("passengers", value)}
          />
        </Field>
      </div>

      <Field id="notes" label="Notes" optional hint="Flight number, luggage, stops on the way, child seat…">
        <textarea
          {...fieldAria("notes", undefined, "hint")}
          rows={3}
          className={`${inputClass} min-h-24 resize-y`}
          value={v.notes}
          onChange={(e) => set("notes", e.target.value)}
        />
      </Field>

      <div>
        <button type="submit" className={buttonClass("whatsapp", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-5" />
          Send booking on WhatsApp
          <Send className="size-4" aria-hidden="true" />
        </button>
        <p id="booking-note" className="mt-3 text-sm text-ink-muted">
          WhatsApp will open with your message ready. Just tap Send.
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-sm font-semibold text-sign">
          {sent ? "WhatsApp opened in a new tab. If it did not open, please allow pop-ups or call us." : ""}
        </p>
      </div>
    </form>
  );
}
