"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  ClipboardList,
  Info,
  MapPin,
  MoveRight,
  Plane,
  Plus,
  Route as RouteIcon,
  ShieldCheck,
} from "lucide-react";
import { estimatorVehicles, fareDisclaimer, type FareTripType } from "@/data/fares";
import { getVehicle, type VehicleId } from "@/data/fleet";
import type { RouteInfo } from "@/data/routes";
import { site } from "@/data/site";
import { estimateFare } from "@/lib/fare";
import { formatINR } from "@/lib/format";
import { openWhatsApp } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Field, dismissKeyboardOnEnter, inputClass, readPrefill } from "@/components/booking/fields";
import { PillToggle, type PillOption } from "./PillToggle";
import { RoutePicker } from "./RoutePicker";
import { VehiclePicker, shortVehicleName } from "./VehiclePicker";

const CUSTOM = "custom";

const tripOptions: PillOption<FareTripType>[] = [
  { value: "outstation", label: "Outstation", Icon: RouteIcon },
  { value: "airport", label: "Airport", Icon: Plane },
];

const journeyOptions: PillOption<"one-way" | "round-trip">[] = [
  { value: "one-way", label: "One way", Icon: MoveRight },
  { value: "round-trip", label: "Round trip", Icon: ArrowLeftRight },
];

/** Only the route fields the estimator needs, so the full route copy is not sent to the browser. */
export type EstimatorRoute = Pick<RouteInfo, "slug" | "from" | "to" | "hub" | "distanceKm" | "time" | "fareType" | "fares">;

/** Up to `n` other vehicles closest to the chosen one in the estimator order (for the comparison list). */
function neighbours(selected: VehicleId, n: number) {
  const at = estimatorVehicles.indexOf(selected);
  return estimatorVehicles
    .map((id, i) => ({ id, d: Math.abs(i - at), i }))
    .filter((x) => x.id !== selected)
    .sort((a, b) => a.d - b.d || a.i - b.i)
    .slice(0, n)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.id);
}

export function FareEstimator({
  routes,
  popular,
  defaultRoute,
}: {
  routes: EstimatorRoute[];
  /** Slugs listed first in the route search */
  popular: string[];
  defaultRoute: string;
}) {
  const uid = useId().replace(/:/g, "");
  const [tripType, setTripType] = useState<FareTripType>("outstation");
  const [routeSlug, setRouteSlug] = useState<string>(defaultRoute);
  const [customKm, setCustomKm] = useState("100");
  const [vehicle, setVehicle] = useState<VehicleId>(estimatorVehicles.includes("sedan") ? "sedan" : estimatorVehicles[0]);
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
    } else if (p.trip === "airport" || p.trip === "outstation") {
      setTripType(p.trip);
    }
    if (p.vehicle && (estimatorVehicles as string[]).includes(p.vehicle)) setVehicle(p.vehicle as VehicleId);
    if (p.km && Number(p.km) > 0) {
      setRouteSlug(CUSTOM);
      setCustomKm(String(Math.round(Number(p.km))));
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [routes]);

  const routeOptions = useMemo(
    () => routes.filter((r) => (tripType === "airport" ? r.fareType === "airport" : r.fareType === "outstation")),
    [tripType, routes],
  );

  // keep the route valid for the chosen trip type
  const effectiveSlug =
    routeSlug === CUSTOM || routeOptions.some((r) => r.slug === routeSlug) ? routeSlug : routeOptions[0]?.slug ?? CUSTOM;

  const route = routes.find((r) => r.slug === effectiveSlug);
  const parsedKm = /^\d+$/.test(customKm) ? Number(customKm) : 0;
  const validCustomKm = Number.isInteger(parsedKm) && parsedKm > 0 && parsedKm <= 2000;
  const kmNumber = route ? route.distanceKm : validCustomKm ? parsedKm : 0;
  const roundTrip = journey === "round-trip";
  const est = estimateFare(vehicle, kmNumber, { roundTrip, routeFare: route?.fares[vehicle] });
  const v = getVehicle(vehicle);
  const kmError = !route && !validCustomKm ? "Enter a whole number between 1 and 2,000 km." : undefined;

  const routeLabel = route ? `${route.from} to ${route.to}` : `Custom trip (${kmNumber} km one way)`;

  const compare = neighbours(vehicle, 3).map((id) => ({
    id,
    total: estimateFare(id, kmNumber, { roundTrip, routeFare: route?.fares[id] }).total,
  }));

  function pickRoute(r: EstimatorRoute) {
    setTripType(r.fareType);
    setRouteSlug(r.slug);
  }

  function enterOwnDistance() {
    setRouteSlug(CUSTOM);
    // the km field is on the page by the next frame
    requestAnimationFrame(() => {
      const km = document.getElementById(`${uid}-km`);
      if (km instanceof HTMLInputElement) {
        km.focus();
        km.select();
      }
    });
  }

  function sendQuote() {
    if (kmError) return;
    const msg = [
      `Hello ${site.name}, I would like to book this trip. Please confirm the exact fare.`,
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
    trip: tripType === "airport" ? "airport" : roundTrip ? "round-trip" : "one-way",
    vehicle,
    ...(route ? { from: route.from, to: route.to } : {}),
    notes: `Website estimate ${formatINR(est.total)} (${est.billedKm} km)`,
  }).toString()}`;

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_23.5rem] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        {/* ---------------- Inputs ---------------- */}
        <div className="rounded-3xl border border-paper-2 bg-milestone p-4 shadow-[var(--shadow-lift)] min-[25rem]:p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sign">Step 1 · Your trip</p>
          <h2 className="mt-0.5 text-2xl font-extrabold leading-tight">Plan the ride</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <PillToggle
              legend="Trip type"
              showLegend
              name={`${uid}-trip`}
              options={tripOptions}
              value={tripType}
              onChange={setTripType}
            />
            <PillToggle
              legend="Journey"
              showLegend
              name={`${uid}-journey`}
              options={journeyOptions}
              value={journey}
              onChange={setJourney}
            />
          </div>

          <Field id={`${uid}-route`} label="Route" className="mt-4">
            <RoutePicker
              id={`${uid}-route`}
              routes={routes}
              popular={popular}
              tripType={tripType}
              selected={route}
              vehicle={vehicle}
              onPick={pickRoute}
              onCustom={enterOwnDistance}
            />
          </Field>
          {/* long route names cut off the distance in the field on phones */}
          {route && (
            <p className="mt-1.5 text-sm tabular-nums text-ink-muted sm:hidden">
              {route.distanceKm} km one way, {route.time}
            </p>
          )}

          {!route && (
            <Field
              id={`${uid}-km`}
              label="Distance (km, one way)"
              error={kmError}
              hint="Check Google Maps for the road distance."
              className="mt-4 sm:max-w-xs"
            >
              <div className="relative">
                <input
                  id={`${uid}-km`}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  enterKeyHint="done"
                  className={`${inputClass} pr-12`}
                  aria-invalid={kmError ? true : undefined}
                  aria-describedby={kmError ? `${uid}-km-error` : `${uid}-km-hint`}
                  value={customKm}
                  onChange={(e) => setCustomKm(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  onKeyDown={dismissKeyboardOnEnter}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-semibold text-ink-muted">
                  km
                </span>
              </div>
            </Field>
          )}

          <div className="mt-5">
            <VehiclePicker
              name={`${uid}-vehicle`}
              vehicles={estimatorVehicles}
              value={vehicle}
              onChange={setVehicle}
              fixedFareFor={(id) => route?.fares[id] !== undefined}
            />
          </div>

          <div className="mt-5 flex flex-col gap-2 border-t border-paper-2 pt-4 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            {roundTrip ? (
              <p className="flex items-start gap-2">
                <Info className="mt-0.5 size-4 shrink-0 text-sign" aria-hidden="true" />
                Round trips are estimated at 2 × the one-way distance.
              </p>
            ) : (
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sign" aria-hidden="true" />
                {route?.fares[vehicle] !== undefined
                  ? "Fixed one-way fare on this route, no return charge."
                  : "Billed on road km at the car's per-km rate."}
              </p>
            )}
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-sign" aria-hidden="true" />
              No sign-up. Nothing is stored.
            </p>
          </div>
        </div>

        {/* ---------------- Live result ---------------- */}
        <section
          aria-labelledby={`${uid}-result`}
          className="on-dark relative overflow-hidden rounded-3xl bg-asphalt p-5 text-paper shadow-[0_30px_60px_-34px_rgb(23_25_30/0.8)] sm:p-6 lg:sticky lg:top-24"
        >
          <div aria-hidden="true" className="lane-dashes absolute inset-x-0 top-0 opacity-60" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <h2
                id={`${uid}-result`}
                className="text-xs font-bold uppercase tracking-[0.18em] text-sarson [font-family:var(--font-sans)] [font-stretch:100%]"
              >
                Your estimate
              </h2>
              <span className="whitespace-nowrap rounded-full border border-asphalt-3 px-2.5 py-0.5 text-xs font-semibold text-on-dark-muted">
                {est.basis === "route" ? "Fixed route fare" : est.basis === "minimum" ? "Minimum fare" : "Per-km fare"}
              </span>
            </div>
            <p className="mt-2 text-sm text-on-dark-muted lg:truncate">
              {routeLabel} · {shortVehicleName(vehicle)} · {roundTrip ? "Round trip" : "One way"}
            </p>

            <div className="mt-3 h-16 overflow-hidden" aria-live="polite" aria-atomic="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.p
                  key={kmError ? "err" : est.total}
                  initial={reduce ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? undefined : { y: -24, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                  className="signage text-6xl font-extrabold leading-none text-paper tabular-nums"
                >
                  {kmError ? "—" : formatINR(est.total)}
                </m.p>
              </AnimatePresence>
            </div>

            {/* ticket perforation */}
            <div aria-hidden="true" className="relative -mx-5 my-4 sm:-mx-6">
              <span className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-paper" />
              <span className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-paper" />
              <div className="mx-5 border-t-2 border-dashed border-asphalt-3" />
            </div>

            <dl className="space-y-2 text-sm">
              {est.basis === "route" ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-on-dark-muted">Fixed one-way fare for this route</dt>
                  <dd className="font-semibold tabular-nums">{formatINR(est.total)}</dd>
                </div>
              ) : (
                <div className="flex justify-between gap-4">
                  <dt className="text-on-dark-muted">
                    {est.billedKm} km × {formatINR(est.perKm)}/km
                  </dt>
                  <dd className="font-semibold tabular-nums">{formatINR(est.distanceCharge)}</dd>
                </div>
              )}
              {est.minFare !== null && (
                <div className="flex justify-between gap-4">
                  <dt className="text-on-dark-muted">Minimum fare{est.basis === "minimum" ? " (applied)" : ""}</dt>
                  <dd className="tabular-nums text-on-dark-muted">{formatINR(est.minFare)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-on-dark-muted">
                  <Check className="size-3.5 shrink-0 text-whatsapp" aria-hidden="true" /> Fuel + driver allowance
                </dt>
                <dd className="font-semibold text-paper">Included</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-on-dark-muted">
                  <Plus className="size-3.5 shrink-0" aria-hidden="true" /> Tolls, parking, permits
                </dt>
                <dd className="text-on-dark-muted">At actuals</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-on-dark-muted">Waiting charge (info)</dt>
                <dd className="tabular-nums text-on-dark-muted">{formatINR(est.waitPerMin)}/min</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-asphalt-2 pt-2.5 text-base">
                <dt className="font-bold">Estimated total</dt>
                <dd className="font-bold tabular-nums text-sarson">{kmError ? "—" : formatINR(est.total)}</dd>
              </div>
            </dl>

            {/* Vehicle comparison */}
            <div className="mt-4 rounded-2xl bg-asphalt-2/70 p-3">
              <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-on-dark-muted">Compare cars for this trip</p>
              <ul className="mt-1.5">
                {compare.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setVehicle(c.id)}
                      className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-1 text-left text-sm transition-colors duration-150 hover:bg-asphalt-3/60 lg:min-h-9"
                      aria-label={`Switch to ${shortVehicleName(c.id)}, ${kmError ? "no estimate" : formatINR(c.total)}`}
                    >
                      <span className="flex items-center gap-2 text-paper">
                        {shortVehicleName(c.id)}
                        <ArrowRight
                          className="size-3.5 text-sarson opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-semibold tabular-nums text-on-dark-muted group-hover:text-paper">
                        {kmError ? "—" : formatINR(c.total)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
              <button
                type="button"
                onClick={sendQuote}
                disabled={!!kmError}
                className={buttonClass("whatsapp", "md", "w-full whitespace-nowrap shadow-[0_8px_20px_-8px_rgb(37_211_102/0.7)]")}
              >
                <WhatsAppIcon className="size-5" /> Book at this fare
              </button>
              <Link href={bookHref} className={buttonClass("outline-light", "md", "whitespace-nowrap")}>
                <ClipboardList className="size-4" aria-hidden="true" /> Booking form
              </Link>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-on-dark-muted">{fareDisclaimer}</p>
          </div>
        </section>
      </div>
    </LazyMotion>
  );
}
