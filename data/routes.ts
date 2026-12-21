/**
 * Routes are edited in /content (see /content/README.md):
 *   - more-routes.json: one line per route; the page text is written for you (/data/moreRoutes.ts)
 *   - routes.json: the main routes, with their own hand-written page text
 * Every route in those files gets its own page (/routes/<slug>/), a sitemap entry and links
 * automatically. Travel times are typical daytime estimates, not promises.
 */
import json from "@/content/routes.json";
import { check, checkFaqs, checkText, isObj, isPositive, isString, isText, isTextList } from "@/lib/validate";
import type { FareTripType } from "./fares";
import { vehicleIds, type VehicleId } from "./fleet";
import { buildMoreRoutes } from "./moreRoutes";

const FILE = "routes.json";

export type RouteFaq = { q: string; a: string };

export type RouteInfo = {
  slug: string;
  from: string;
  to: string;
  /** Outstation or airport trip (used by the estimator's trip type) */
  fareType: FareTripType;
  /** Starting city, used by the "Starting from" filter (an airport counts as its city) */
  hub: string;
  distanceKm: number;
  time: string;
  /** Short line for cards */
  summary: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  roadNotes: string;
  suits: string;
  tips: string[];
  faqs: RouteFaq[];
  related: string[];
  priority?: "required" | "extra";
  /** Fixed one-way fare (₹) per vehicle id. Cars not listed are quoted on WhatsApp. */
  fares: Partial<Record<VehicleId, number>>;
  /** Destination photo path under /public, or "" for the placeholder */
  image: string;
  imageAlt: string;
};

const raw: unknown = json;
check(isObj(raw), FILE, "file", 'must look like { "hubs": [...], "popular": [...], "routes": [...] }');
check(isTextList(raw.hubs), FILE, "hubs", "must be a list of city names");
check(Array.isArray(raw.routes) && raw.routes.length > 0, FILE, "routes", "must be a non-empty list");
const hubs = new Set(raw.hubs);
const slugs = new Set<string>();
raw.routes.forEach((r: unknown, i: number) => {
  const at = `routes[${i}]`;
  check(isObj(r), FILE, at, "must be an object");
  checkText(r, ["slug", "from", "to", "hub", "time", "summary", "h1", "metaTitle", "metaDescription", "intro", "roadNotes", "suits"], FILE, at);
  const where = `${at} ("${r.slug}")`;
  check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(r.slug)), FILE, `${where}.slug`, "use lowercase letters, numbers and dashes only");
  check(!slugs.has(String(r.slug)), FILE, `${where}.slug`, "this slug is used twice");
  slugs.add(String(r.slug));
  check(r.fareType === "outstation" || r.fareType === "airport", FILE, `${where}.fareType`, 'must be "outstation" or "airport"');
  check(hubs.has(String(r.hub)), FILE, `${where}.hub`, `must be one of: ${[...hubs].join(", ")}`);
  check(isPositive(r.distanceKm), FILE, `${where}.distanceKm`, "must be a number above 0");
  check(isTextList(r.tips), FILE, `${where}.tips`, "must be a list of text lines");
  checkFaqs(r.faqs, FILE, `${where}.faqs`);
  check(isTextList(r.related) || (Array.isArray(r.related) && r.related.length === 0), FILE, `${where}.related`, "must be a list of route slugs");
  check(r.priority === undefined || r.priority === "required" || r.priority === "extra", FILE, `${where}.priority`, 'must be "required" or "extra"');
  check(isObj(r.fares), FILE, `${where}.fares`, 'must look like { "sedan": 1700, "ertiga": 2500 }');
  for (const [id, f] of Object.entries(r.fares)) {
    check(vehicleIds.has(id), FILE, `${where}.fares.${id}`, `"${id}" is not a vehicle id in fleet.json`);
    check(isPositive(f), FILE, `${where}.fares.${id}`, "must be a number above 0");
  }
  check(isString(r.image), FILE, `${where}.image`, 'must be a path like "/images/routes/shimla.jpg" or ""');
  check(isString(r.imageAlt), FILE, `${where}.imageAlt`, 'must be text (can be "")');
  check(r.image === "" || isText(r.imageAlt), FILE, `${where}.imageAlt`, "describe the photo when an image is set");
});
for (const r of raw.routes as { slug: string; related: string[] }[]) {
  for (const s of r.related) check(slugs.has(s), FILE, `route "${r.slug}".related`, `"${s}" is not a route slug`);
}
check(isTextList(raw.popular), FILE, "popular", "must be a list of route slugs");
for (const s of raw.popular) check(slugs.has(s), FILE, "popular", `"${s}" is not a route slug`);

const mainRoutes = json.routes as RouteInfo[];

export const routes: RouteInfo[] = [...mainRoutes, ...buildMoreRoutes(mainRoutes)];

export const getRoute = (slug: string) => routes.find((r) => r.slug === slug);

/** Starting cities: the main ones in the order of routes.json, then the rest A to Z */
export const routeHubs: string[] = [
  ...json.hubs,
  ...[...new Set(routes.map((r) => r.hub))].filter((h) => !json.hubs.includes(h)).sort((a, b) => a.localeCompare(b, "en-IN")),
];

/** Featured on the home page and in the footer */
export const popularRouteSlugs: string[] = json.popular;
