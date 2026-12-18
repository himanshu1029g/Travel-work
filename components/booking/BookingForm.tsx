"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeftRight, Check } from "lucide-react";
import { getVehicle } from "@/data/fleet";
import { buildBookingMessage, openWhatsApp, tripTypes, type TripType } from "@/lib/whatsapp";
import {
  DatePicker,
  Dropdown,
  Field,
  PlaceAutocomplete,
  TimePicker,
  dismissKeyboardOnEnter,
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
import { BookingSummary } from "./BookingSummary";
import { CarPicker } from "./CarPicker";
import { TripTypeTabs } from "./TripTypeTabs";
import { SUGGEST, estimateTrip, findRoute, perKmFor, sizesOf, vehicleText, type BookingRoute } from "./bookingData";

type Values = {
  name: string;
  phone: string;
  tripType: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  /** Vehicle id, SUGGEST, or "" */
  vehicle: string;
  /** Seat size of the chosen vehicle */
  seats: number;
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
  seats: 0,
  passengers: "",
  notes: "",
};

const passengerOptions = [...Array.from({ length: 11 }, (_, i) => String(i + 1)), "12+"].map((option) => ({
  value: option,
  label: option,
}));

/** Full booking form (/book/). Nothing is stored; submit opens WhatsApp with the message ready. */
export function BookingForm({ placeSuggestions, routes }: { placeSuggestions: string[]; routes: BookingRoute[] }) {
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const today = useToday();
  const formRef = useRef<HTMLFormElement>(null);

  // Prefill from query string (?vehicle=sedan&trip=airport&from=Ludhiana&to=Chandigarh&notes=...)
  useEffect(() => {
    const p = readPrefill(["vehicle", "seats", "trip", "from", "to", "notes", "date"]);
    if (Object.keys(p).length === 0) return;
    const car = getVehicle(p.vehicle);
    const trip = tripTypes.find((t) => t.value === p.trip)?.value;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    setV((cur) => ({
      ...cur,
      ...(car && { vehicle: car.id, seats: sizesOf(car).find((n) => String(n) === p.seats) ?? car.seats }),
      tripType: trip ?? cur.tripType,
      pickup: p.from ?? cur.pickup,
      drop: p.to ?? cur.drop,
      notes: p.notes ?? cur.notes,
      date: p.date ?? cur.date,
    }));
  }, []);

  function update(patch: Partial<Values>) {
    setV((cur) => ({ ...cur, ...patch }));
    setErrors((cur) => {
      const next = { ...cur };
      for (const key of Object.keys(patch) as (keyof Values)[]) delete next[key];
      return next;
    });
    setSent(false);
  }

  /** Keys are added in on-screen order: the first one gets the focus. */
  function validate(values: Values): Errors {
    const e: Errors = {};
    if (!values.pickup.trim()) e.pickup = "Please enter the pickup location.";
    if (!values.drop.trim()) e.drop = "Please enter the drop location.";
    if (!values.date) e.date = "Please choose a travel date.";
    else if (!isValidISODate(values.date)) e.date = "Please choose a valid travel date.";
    else if (today && values.date < today) e.date = "The date cannot be in the past.";
    if (!values.time) e.time = "Please choose a pickup time.";
    else if (!isValidTime(values.time)) e.time = "Enter a valid time in 24-hour format, e.g. 08:30.";
    if (!values.passengers) e.passengers = "Please choose the number of passengers.";
    if (!values.vehicle) e.vehicle = "Please choose a vehicle.";
    if (!values.name.trim()) e.name = "Please enter your name.";
    else if (!isValidPersonName(values.name)) e.name = "Use letters only for your name.";
    if (!values.phone.trim()) e.phone = "Please enter your mobile number.";
    else if (!normaliseIndianMobile(values.phone)) e.phone = "Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.";
    return e;
  }

  const car = vehicleText(v.vehicle, v.seats);

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      const control = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      control?.focus({ preventScroll: true });
      // Centred, so neither the sticky header nor the phone action bar covers the field.
      control?.scrollIntoView({ block: "center" });
      return;
    }
    const phone = normaliseIndianMobile(v.phone) ?? v.phone;
    openWhatsApp(
      buildBookingMessage({
        name: v.name,
        phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
        tripType: v.tripType,
        pickup: v.pickup,
        drop: v.drop,
        date: v.date,
        time: v.time,
        vehicle: car,
        passengers: v.passengers,
        notes: v.notes,
      }),
    );
    setSent(true);
  }

  const route = useMemo(() => findRoute(routes, v.pickup, v.drop), [routes, v.pickup, v.drop]);
  const hasCar = v.vehicle !== "" && v.vehicle !== SUGGEST;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Book a ride"
      aria-describedby="booking-note"
      // Right padding on small laptops keeps the summary clear of the floating call buttons.
      className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:pr-12 xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-6 min-[85rem]:pr-0"
    >
      <div className="min-w-0 rounded-3xl border border-paper-2 bg-milestone p-4 shadow-[var(--shadow-lift)] min-[25rem]:p-5 sm:p-6">
        <Group
          id="trip"
          step={1}
          title="Your trip"
          done={!!v.pickup.trim() && !!v.drop.trim()}
          action={
            <TripTypeTabs name="tripType" value={v.tripType} onChange={(tripType) => update({ tripType })} variant="pill" />
          }
        >
          <div className="grid grid-cols-1 gap-x-2 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <Field id="pickup" label="Pickup location" error={errors.pickup}>
              <PlaceAutocomplete
                id="pickup"
                value={v.pickup}
                suggestions={placeSuggestions}
                error={errors.pickup}
                placeholder="e.g. Model Town, Ludhiana"
                onChange={(pickup) => update({ pickup })}
              />
            </Field>
            <button
              type="button"
              onClick={() => update({ pickup: v.drop, drop: v.pickup })}
              aria-label="Swap pickup and drop"
              className="-my-1 grid size-11 place-items-center justify-self-center rounded-full border border-paper-2 bg-paper text-asphalt transition-colors duration-150 hover:bg-sarson-soft sm:my-0 sm:mt-7"
            >
              <ArrowLeftRight className="size-4 rotate-90 sm:rotate-0" aria-hidden="true" />
            </button>
            <Field id="drop" label="Drop location" error={errors.drop}>
              <PlaceAutocomplete
                id="drop"
                value={v.drop}
                suggestions={placeSuggestions}
                error={errors.drop}
                placeholder={v.tripType === "airport" ? "e.g. Chandigarh Airport" : "e.g. Chandigarh"}
                onChange={(drop) => update({ drop })}
              />
            </Field>
          </div>
        </Group>

        <Group
          id="when"
          step={2}
          title="Date, time and people"
          done={isValidISODate(v.date) && isValidTime(v.time) && !!v.passengers}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field id="date" label="Travel date" error={errors.date}>
              <DatePicker
                id="date"
                value={v.date}
                min={today || undefined}
                error={errors.date}
                onChange={(date) => update({ date })}
              />
            </Field>
            <Field id="time" label="Pickup time" error={errors.time} hint="24-hour time, e.g. 08:30">
              <TimePicker id="time" value={v.time} error={errors.time} hint="hint" onChange={(time) => update({ time })} />
            </Field>
            <Field id="passengers" label="Passengers" error={errors.passengers}>
              <Dropdown
                id="passengers"
                value={v.passengers}
                options={passengerOptions}
                placeholder="How many?"
                error={errors.passengers}
                onChange={(passengers) => update({ passengers })}
              />
            </Field>
          </div>
        </Group>

        <Group id="car" step={3} title="Choose your car" done={!!v.vehicle}>
          <CarPicker
            value={v.vehicle}
            seats={v.seats}
            passengers={v.passengers}
            route={route}
            trip={v.tripType}
            error={errors.vehicle}
            onChange={(vehicle, seats) => update({ vehicle, seats })}
          />
        </Group>

        <Group
          id="you"
          step={4}
          title="Your details"
          done={isValidPersonName(v.name) && !!normaliseIndianMobile(v.phone)}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}>
              <input
                {...fieldAria("name", errors.name)}
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="done"
                onKeyDown={dismissKeyboardOnEnter}
                className={inputClass}
                value={v.name}
                maxLength={80}
                onChange={(e) => update({ name: sanitizePersonName(e.target.value) })}
              />
            </Field>
            <Field id="phone" label="Mobile number" error={errors.phone} hint="10-digit number. We may call to confirm.">
              <input
                {...fieldAria("phone", errors.phone, "hint")}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                enterKeyHint="done"
                onKeyDown={dismissKeyboardOnEnter}
                placeholder="98765 43210"
                className={inputClass}
                value={v.phone}
                onChange={(e) => update({ phone: sanitizePhoneNumber(e.target.value) })}
              />
            </Field>
            <Field
              id="notes"
              label="Notes"
              optional
              hint="Flight number, luggage, stops on the way, child seat…"
              className="sm:col-span-2"
            >
              <textarea
                {...fieldAria("notes", undefined, "hint")}
                rows={2}
                className={`${inputClass} resize-y`}
                value={v.notes}
                onChange={(e) => update({ notes: e.target.value })}
              />
            </Field>
          </div>
        </Group>
      </div>

      <BookingSummary
        trip={v.tripType}
        pickup={v.pickup}
        drop={v.drop}
        date={v.date}
        time={v.time}
        car={car}
        passengers={v.passengers}
        route={route}
        estimate={hasCar ? estimateTrip(route, v.vehicle, v.seats, v.tripType) : undefined}
        perKm={hasCar ? perKmFor(v.vehicle, v.seats) : undefined}
        errorCount={Object.keys(errors).length}
        sent={sent}
      />
    </form>
  );
}

/** Numbered group of fields; the number turns into a tick once its required fields are filled. */
function Group({
  id,
  step,
  title,
  done,
  action,
  children,
}: {
  id: string;
  step: number;
  title: string;
  done: boolean;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`booking-${id}`}
      className="border-t border-paper-2 py-5 first:border-t-0 first:pt-0 last:pb-0"
    >
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-200 ${
              done ? "bg-sign text-milestone" : "bg-sarson text-asphalt"
            }`}
          >
            {done ? <Check className="size-4" strokeWidth={3} /> : step}
          </span>
          <h2 id={`booking-${id}`} className="text-2xl font-extrabold leading-none">
            {title}
          </h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
