import { site } from "@/data/site";

export const DEFAULT_WA_TEXT = "Hello Sakshi Taxi Service, I want to book a cab.";

/** wa.me link with optional pre-filled text. */
export function waLink(text: string = DEFAULT_WA_TEXT) {
  return `https://wa.me/${site.phone.international}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phone.tel}`;

export type TripType = "one-way" | "airport" | "local" | "round-trip";

export const tripTypes: { value: TripType; label: string }[] = [
  { value: "one-way", label: "One way" },
  { value: "airport", label: "Airport" },
  { value: "local", label: "Local" },
  { value: "round-trip", label: "Round trip" },
];

export const tripTypeLabel = (t: string) =>
  tripTypes.find((x) => x.value === t)?.label ?? t;

export type BookingDetails = {
  name?: string;
  phone?: string;
  tripType: string;
  pickup: string;
  drop?: string;
  date: string;
  time?: string;
  vehicle: string;
  passengers?: string;
  notes?: string;
};

const orDash = (v?: string) => (v && v.trim() ? v.trim() : "-");

/** Turns "2026-12-24" into "24 Dec 2026" (falls back to the raw value). */
export function prettyDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}`;
}

/** Turns "05:30" into "5:30 AM". */
export function prettyTime(hhmm?: string) {
  if (!hhmm) return "";
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) return hhmm;
  const h = Number(m[1]);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m[2]} ${suffix}`;
}

/** The booking message template from the brief. */
export function buildBookingMessage(d: BookingDetails) {
  return [
    "Hello Sakshi Taxi Service, I want to book a cab.",
    "",
    `Name: ${orDash(d.name)}`,
    `Phone: ${orDash(d.phone)}`,
    `Trip type: ${tripTypeLabel(d.tripType)}`,
    `Pickup: ${orDash(d.pickup)}`,
    `Drop: ${orDash(d.drop)}`,
    `Date: ${d.date ? prettyDate(d.date) : "-"}`,
    `Time: ${orDash(prettyTime(d.time))}`,
    `Vehicle: ${orDash(d.vehicle)}`,
    `Passengers: ${orDash(d.passengers)}`,
    `Notes: ${orDash(d.notes)}`,
  ].join("\n");
}

let whatsappWindow: Window | null = null;

/** Opens or reuses this site's WhatsApp tab. Must be called from a user event (click/submit). */
export function openWhatsApp(text: string) {
  const url = waLink(text);
  if (whatsappWindow && !whatsappWindow.closed) {
    whatsappWindow.location.href = url;
    whatsappWindow.focus();
    return;
  }

  whatsappWindow = window.open(url, "sakshi-whatsapp");
  if (whatsappWindow) whatsappWindow.opener = null;
  else window.location.assign(url);
}
