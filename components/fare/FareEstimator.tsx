"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { estimatorVehicles, fareDisclaimer, type FareTripType } from "@/data/fares";
import { getVehicle, type VehicleId } from "@/data/fleet";
import { routes } from "@/data/routes";
import { estimateFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { openWhatsApp } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Dropdown, Field, inputClass, readPrefill } from "@/components/booking/fields";

const CUSTOM = "custom";

const tripOptions: { value: FareTripType; label: string }[] = [
  { value: "outstation", label: "Outstation" },
  { value: "airport", label: "Airport" },
  { value: "local", label: "Local" },
];

function Segmented<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-2xl bg-paper-2 p-1">
        {options.map((o) => (
          <div key={o.value}>
            <input
              type="radio"
              id={`${name}-${o.value}`}
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <label
              htmlFor={`${name}-${o.value}`}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-2 text-sm font-semibold transition-colors duration-150 hover:bg-milestone peer-checked:bg-sarson peer-checked:shadow-sm peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign"
            >
              {o.label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export function FareEstimator() {
  const uid = useId().replace(/:/g, "");
  const [tripType, setTripType] = useState<FareTripType>("outstation");
  const [routeSlug, setRouteSlug] = useState<string>("ludhiana-to-chandigarh");
  const [customKm, setCustomKm] = useState("25");
  const [vehicle, setVehicle] = useState<VehicleId>("sedan");
  const [journey, setJourney] = useState<"one-way" | "round-trip">("one-way");
  const reduce = useReducedMotion();

  // Prefill from ?route=slug&vehicle=id&km=..
  useEffect(() => {
    const p = readPrefill(["route", "vehicle", "km", "trip"]);
    const r = routes.find((x) => x.slug === p.route);
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL after hydration */
    if (r) {
      setTripType(r.fareType);
      setRouteSlug(r.slug);
    } else if (p.trip === "local" || p.trip === "airport" || p.trip === "outstation") {
      setTripType(p.trip);
    }
    if (p.vehicle && (estimatorVehicles as string[]).includes(p.vehicle)) setVehicle(p.vehicle as VehicleId);
    if (p.km && Number(p.km) > 0) {
      setRouteSlug(CUSTOM);
      setCustomKm(String(Math.round(Number(p.km))));
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const routeOptions = useMemo(
    () => routes.filter((r) => (tripType === "airport" ? r.fareType === "airport" : r.fareType === "outstation")),
    [tripType],
  );

  // keep the route valid for the chosen trip type
  const effectiveSlug =
    tripType === "local" ? CUSTOM : routeSlug === CUSTOM || routeOptions.some((r) => r.slug === routeSlug) ? routeSlug : routeOptions[0]?.slug ?? CUSTOM;

  const route = routes.find((r) => r.slug === effectiveSlug);
  const parsedKm = /^\d+$/.test(customKm) ? Number(customKm) : 0;
  const validCustomKm = Number.isInteger(parsedKm) && parsedKm > 0 && parsedKm <= 2000;
  const kmNumber = route ? route.distanceKm : validCustomKm ? parsedKm : 0;
  const roundTrip = journey === "round-trip";
  const est = estimateFare(vehicle, tripType, kmNumber, roundTrip);
  const v = getVehicle(vehicle);
  const kmError = !route && !validCustomKm ? "Enter a whole number between 1 and 2,000 km." : undefined;

  const routeLabel = route ? `${route.from} to ${route.to}` : `Custom trip (${kmNumber} km one way)`;

  function sendQuote() {
    if (kmError) return;
    const msg = [
      "Hello Sakshi Taxi Service, please share the exact fare for this trip.",
      "",
      `Trip type: ${tripOptions.find((t) => t.value === tripType)?.label}`,
      `Route: ${routeLabel}`,
      `Journey: ${roundTrip ? "Round trip" : "One way"}`,
      `Vehicle: ${v?.label ?? vehicle}`,
      `Estimated distance: ${est.billedKm} km`,
      `Website estimate: ${formatINR(est.total)}`,
    ].join("\n");
    openWhatsApp(msg);
  }

  const bookHref = `/book/?${new URLSearchParams({
    trip: tripType === "airport" ? "airport" : tripType === "local" ? "local" : roundTrip ? "round-trip" : "one-way",
    vehicle,
    ...(route ? { from: route.from, to: route.to } : {}),
    notes: `Website estimate ${formatINR(est.total)} (${est.billedKm} km)`,
  }).toString()}`;

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* Inputs */}
        <div className="space-y-5 rounded-3xl border border-paper-2 bg-milestone p-5 shadow-[var(--shadow-stone)] sm:p-7">
          <Segmented legend="Trip type" name={`${uid}-trip`} options={tripOptions} value={tripType} onChange={setTripType} />

          {tripType !== "local" && (
            <Field id={`${uid}-route`} label="Route">
              <Dropdown
                id={`${uid}-route`}
                value={effectiveSlug}
                options={[
                  ...routeOptions.map((r) => ({
                    value: r.slug,
                    label: `${r.from} → ${r.to} (${r.distanceKm} km)`,
                  })),
                  { value: CUSTOM, label: "Other route: enter km myself" },
                ]}
                placeholder="Choose a route"
                onChange={setRouteSlug}
              />
            </Field>
          )}

          {!route && (
            <Field
              id={`${uid}-km`}
              label="Distance (km, one way)"
              error={kmError}
              hint={tripType === "local" ? "Rough distance of your ride inside the city." : "Check Google Maps for the road distance."}
            >
              <input
                id={`${uid}-km`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                aria-invalid={kmError ? true : undefined}
                aria-describedby={kmError ? `${uid}-km-error` : `${uid}-km-hint`}
                value={customKm}
                onChange={(e) => setCustomKm(e.target.value.replace(/\D/g, "").slice(0, 5))}
              />
            </Field>
          )}

          <Field id={`${uid}-vehicle`} label="Vehicle">
            <Dropdown
              id={`${uid}-vehicle`}
              value={vehicle}
              options={estimatorVehicles.map((id) => ({ value: id, label: getVehicle(id)?.label ?? id }))}
              placeholder="Choose a vehicle"
              onChange={(value) => setVehicle(value as VehicleId)}
            />
          </Field>

          <Segmented
            legend="Journey"
            name={`${uid}-journey`}
            options={[
              { value: "one-way", label: "One way" },
              { value: "round-trip", label: "Round trip" },
            ]}
            value={journey}
            onChange={setJourney}
          />
          {roundTrip && (
            <p className="flex items-start gap-2 text-sm text-ink-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-sign" aria-hidden="true" />
              Round trips are estimated at 2 × the one-way distance.
            </p>
          )}
        </div>

        {/* Result */}
        <section
          aria-labelledby={`${uid}-result`}
          className="on-dark relative overflow-hidden rounded-3xl bg-asphalt p-6 text-paper sm:p-8"
        >
          <div aria-hidden="true" className="lane-dashes absolute inset-x-0 bottom-0 opacity-70" />
          <h2 id={`${uid}-result`} className="text-sm font-bold uppercase tracking-[0.16em] text-sarson [font-family:var(--font-sans)] [font-stretch:100%]">
            Your estimate
          </h2>
          <p className="mt-1 text-on-dark-muted">
            {routeLabel} · {v?.name} · {roundTrip ? "Round trip" : "One way"}
          </p>

          <div className="mt-5 h-[4.5rem] overflow-hidden" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.p
                key={kmError ? "err" : est.total}
                initial={reduce ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? undefined : { y: -24, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                className="signage text-6xl font-extrabold leading-none text-paper tabular-nums sm:text-7xl"
              >
                {kmError ? "—" : formatINR(est.total)}
              </m.p>
            </AnimatePresence>
          </div>

          <dl className="mt-6 space-y-2.5 border-t border-asphalt-2 pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-on-dark-muted">Base fare</dt>
              <dd className="font-semibold tabular-nums">{formatINR(est.base)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-dark-muted">
                {est.billedKm} km × {formatINR(est.perKm)}/km
              </dt>
              <dd className="font-semibold tabular-nums">{formatINR(est.distanceCharge)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-asphalt-2 pt-2.5 text-base">
              <dt className="font-bold">Estimated total</dt>
              <dd className="font-bold tabular-nums text-sarson">{formatINR(est.total)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-dark-muted">Waiting charge (info)</dt>
              <dd className="tabular-nums text-on-dark-muted">{formatINR(est.waitPerMin)}/min</dd>
            </div>
          </dl>

          <p className="mt-5 rounded-xl bg-asphalt-2 px-4 py-3 text-sm text-on-dark-muted">{fareDisclaimer}</p>

          <div className="mt-6 flex flex-col gap-3 pb-4 sm:flex-row">
            <button type="button" onClick={sendQuote} disabled={!!kmError} className={buttonClass("whatsapp", "md", "flex-1")}>
              <WhatsAppIcon className="size-5" /> Get exact quote on WhatsApp
            </button>
            <Link href={bookHref} className={buttonClass("outline-light", "md")}>
              Book this ride <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </LazyMotion>
  );
}
