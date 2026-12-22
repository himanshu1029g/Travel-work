/**
 * Turns the one-line routes in /content/more-routes.json into full routes: slug, page text,
 * tips, questions and related links are written here, so nobody has to type them.
 * City facts come from /content/cities.json. A city that is not listed there still works;
 * its page then uses the general wording.
 */
import json from "@/content/more-routes.json";
import citiesJson from "@/content/cities.json";
import { formatINR } from "@/lib/format";
import { check, checkText, isObj, isPositive, isText, isTextList } from "@/lib/validate";
import { vehicleIds } from "./fleet";
import type { RouteInfo } from "./routes";

const FILE = "more-routes.json";
const CITIES = "cities.json";

type City = { about: string; suits: string; tip: string };
type ShortRoute = {
  from: string;
  to: string;
  distanceKm: number;
  time: string;
  via?: string[];
  fares?: RouteInfo["fares"];
};

/* ---------- checks: a typo stops the build and names the line ---------- */

const cities: Record<string, unknown> = citiesJson;
for (const [name, c] of Object.entries(cities)) {
  check(isObj(c), CITIES, `"${name}"`, 'must look like { "about": "...", "suits": "...", "tip": "..." }');
  checkText(c, ["about", "suits", "tip"], CITIES, `"${name}"`);
}

const raw: unknown = json;
check(isObj(raw) && Array.isArray(raw.routes), FILE, "file", 'must look like { "routes": [...] }');
raw.routes.forEach((r: unknown, i: number) => {
  check(isObj(r), FILE, `routes[${i}]`, "must be an object");
  checkText(r, ["from", "to", "time"], FILE, `routes[${i}]`);
  const where = `"${r.from}" to "${r.to}"`;
  check(r.from !== r.to, FILE, where, "from and to are the same place");
  check(isPositive(r.distanceKm), FILE, `${where}, distanceKm`, "must be a number above 0, without quotes");
  check(r.via === undefined || isTextList(r.via), FILE, `${where}, via`, 'must be a list of towns like ["Khanna", "Ambala"]');
  check(r.fares === undefined || isObj(r.fares), FILE, `${where}, fares`, 'must look like { "sedan": 1700, "ertiga": 2500 }');
  for (const [id, f] of Object.entries(r.fares ?? {})) {
    check(vehicleIds.has(id), FILE, `${where}, fares`, `"${id}" is not a vehicle id in fleet.json`);
    check(isPositive(f), FILE, `${where}, fares, ${id}`, "must be a number above 0, without quotes");
  }
});

/* ---------- text ---------- */

const isAirport = (place: string) => /\bairport\b/i.test(place);
/** "Delhi Airport (IGI)" → "Delhi" */
const cityOf = (place: string) => place.replace(/\s*\(.*\)$/, "").replace(/\s+airport$/i, "").trim();
const cityInfo = (place: string): City | undefined => {
  const c = Object.hasOwn(cities, cityOf(place)) ? cities[cityOf(place)] : undefined;
  return isText((c as City | undefined)?.about) ? (c as City) : undefined;
};

export const slugOf = (from: string, to: string) =>
  `${from} to ${to}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const listText = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Same route, same wording on every build; different routes get different lines. */
function pick<T>(slug: string, options: T[]): T {
  let n = 0;
  for (const ch of slug) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return options[n % options.length];
}

function expand(r: ShortRoute): RouteInfo {
  const { from, to, distanceKm: km } = r;
  const slug = slugOf(from, to);
  const time = r.time.replace(/^about\s+/i, "");
  const fares = r.fares ?? {};
  const toAir = isAirport(to);
  const fromAir = isAirport(from);
  const dest = cityInfo(to);

  const intro = toAir
    ? `Flying from ${to}? ${pick(slug, [
        `We pick you up at your door in ${from} and plan the start around your flight, with time kept for traffic and the security queue.`,
        `Give us your flight time and we work out when to leave ${from}, so you reach the terminal without a rush.`,
        `Your driver comes to your door in ${from}, helps with the bags and drops you right at the departure gate.`,
      ])}`
    : fromAir
      ? `Landing at ${from} and heading to ${to}? ${pick(slug, [
          `Your driver checks the flight, meets you at arrivals and takes you and your bags straight home.`,
          `We time the pickup to your flight, so there is no bus or train to catch after a long journey.`,
          `The car is there when you come out, with room for your suitcases and a direct drive to your door.`,
        ])}`
      : `${dest ? `${dest.about} ` : ""}${pick(slug, [
          `We pick you up at your door in ${from} and drop you right where you need to be in ${to}.`,
          `Book a one-way cab from ${from} and pay only for your side of the trip.`,
          `Your driver comes to your home, hotel or station in ${from} and takes you straight to ${to}.`,
        ])}`;

  const road = r.via?.length ? `The usual road runs through ${listText(r.via)}. ` : "";
  const stop =
    km > 200
      ? "Plan a meal stop on the way; the driver knows the clean dhabas on this road."
      : "The driver will stop for tea or a meal whenever you ask.";

  const luggageTip =
    km > 250
      ? "On a long drive, the Innova Crysta or Hycross gives the most legroom and boot space."
      : "Families of five or six travel more comfortably in an Ertiga or Kia Carens.";
  const flightTip = toAir
    ? "Share your flight time and terminal when you book, so we can plan the pickup."
    : fromAir
      ? "Share your flight number and terminal; the driver checks for delays before leaving."
      : undefined;

  const priced = [
    ["sedan", "a sedan"],
    ["ertiga", "an Ertiga"],
    ["innova-crysta", "an Innova Crysta"],
  ].flatMap(([id, label]) => (fares[id] === undefined ? [] : [`${formatINR(fares[id])} for ${label}`]));

  // search snippet: lead with the lowest fixed fare when there is one
  const fareList = Object.values(fares).filter((n): n is number => typeof n === "number");
  const lowest = fareList.length ? Math.min(...fareList) : undefined;
  const pricedTitle = lowest === undefined ? "" : `${from} to ${to} Taxi Fare | One-Way from ${formatINR(lowest)}`;
  const facts = `Book a ${from} to ${to} taxi: about ${km} km, ${time}.`;
  const pricedDescription = `${facts} One-way from ${formatINR(lowest ?? 0)} with fuel and driver. Sedan, Ertiga, Carens, Innova. Book on WhatsApp 24x7.`;
  // long place names: drop the car list so the snippet is not cut off
  const metaDescription =
    lowest === undefined
      ? `${facts} Sedan, Ertiga, Kia Carens and Innova with fuel and driver included. Book on WhatsApp.`
      : pricedDescription.length <= 160
        ? pricedDescription
        : `${facts} One-way from ${formatINR(lowest)}, fuel and driver included. Book on WhatsApp 24x7.`;

  return {
    slug,
    from,
    to,
    fareType: toAir || fromAir ? "airport" : "outstation",
    hub: cityOf(from),
    distanceKm: km,
    time: `about ${time}`,
    summary: `One-way and round-trip cabs from ${from} to ${to}, about ${km} km.`,
    h1: `${from} to ${to} Taxi`,
    metaTitle: lowest !== undefined && pricedTitle.length <= 60 ? pricedTitle : `${from} to ${to} Taxi | One-Way Cab Fare`,
    metaDescription,
    intro,
    roadNotes: `${road}It is about ${km} km and normally takes ${time} in daytime traffic. ${stop}`,
    suits: toAir
      ? `Flyers from ${from}, families seeing someone off, and anyone travelling with heavy luggage.`
      : fromAir
        ? `NRI families, students and business travellers going home to ${to} after a flight.`
        : (dest?.suits ?? "Families, business travellers and anyone who wants a direct door-to-door ride."),
    tips: [
      flightTip ?? dest?.tip ?? `Share a landmark in ${to} so the driver finds the address quickly.`,
      luggageTip,
      "Toll tax, parking and any state permit are paid on the way and are not part of the fare.",
    ],
    faqs: [
      {
        q: `What is the one-way taxi fare from ${from} to ${to}?`,
        a: priced.length
          ? `The one-way fare is ${listText(priced)}. Fuel and the driver's allowance are included; tolls, parking and any permit are extra.`
          : `Send us your date and car on WhatsApp and we will share the fare. Fuel and the driver's allowance are included; tolls, parking and any permit are extra.`,
      },
      {
        q: `How far is ${to} from ${from} by road?`,
        a: `It is about ${km} km and usually takes ${time}. Traffic, weather and stops can change the time.`,
      },
      fromAir
        ? {
            q: "What if my flight is delayed?",
            a: "The driver checks your flight status before leaving and waits for you at arrivals. Share your flight number when you book.",
          }
        : {
            q: "Can I book a round trip?",
            a: "Yes. Choose round trip in the booking form and tell us how long you will stay. We share the round-trip fare on WhatsApp before the trip.",
          },
    ],
    related: [],
    priority: "extra",
    fares,
    image: "",
    imageAlt: "",
  };
}

/** Return trip first, then nearby trips from the same city, then other ways to the same place. */
function relatedFor(r: RouteInfo, all: RouteInfo[]): string[] {
  const byDistance = (a: RouteInfo, b: RouteInfo) => Math.abs(a.distanceKm - r.distanceKm) - Math.abs(b.distanceKm - r.distanceKm);
  const others = all.filter((x) => x.slug !== r.slug);
  const back = others.filter((x) => cityOf(x.from) === cityOf(r.to) && cityOf(x.to) === cityOf(r.from));
  const sameStart = others.filter((x) => x.hub === r.hub).sort(byDistance);
  const sameEnd = others.filter((x) => x.to === r.to).sort(byDistance);
  const list = [...back.slice(0, 1), ...sameStart.slice(0, 2), ...sameEnd.slice(0, 3), ...sameStart.slice(2)];
  return [...new Set(list.map((x) => x.slug))].slice(0, 4);
}

/** All one-line routes as full routes. `detailed` are the routes from routes.json. */
export function buildMoreRoutes(detailed: RouteInfo[]): RouteInfo[] {
  const more = (json.routes as ShortRoute[]).map(expand);
  const seen = new Set(detailed.map((r) => r.slug));
  for (const r of more) {
    check(!seen.has(r.slug), FILE, `"${r.from}" to "${r.to}"`, "this route already exists (in this file or in routes.json)");
    seen.add(r.slug);
  }
  const all = [...detailed, ...more];
  return more.map((r) => ({ ...r, related: relatedFor(r, all) }));
}
