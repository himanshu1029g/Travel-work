/**
 * Vehicles are edited in /content/fleet.json (see /content/README.md).
 * To change a photo: drop a 1200x750 (16:10) .webp in /public/images/fleet/ and set `image` to its path.
 * Leave `image` as "" to show a "Photo coming soon" placeholder. If the photo is not your own, fill in
 * `imageCredit` (shown on the fleet page, see /docs/photo-credits.md); remove it for your own photos.
 */
import json from "@/content/fleet.json";
import { check, checkText, isObj, isPositive, isString, isText } from "@/lib/validate";

const FILE = "fleet.json";

/** A vehicle id from fleet.json, e.g. "sedan" or "innova-crysta". */
export type VehicleId = string;

/** Author, licence and source of a photo that is not ours. CC BY and CC BY-SA photos must show this. */
export type ImageCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  /** Page the photo comes from */
  source: string;
  /** What was changed, e.g. "Cropped and resized" */
  changes: string;
};

export type Vehicle = {
  id: VehicleId;
  name: string;
  /** Shown in dropdowns and WhatsApp messages */
  label: string;
  category: string;
  /** Passenger seats (driver not included). For multi-size vehicles this is the smallest. */
  seats: number;
  /** Available seat sizes, if the vehicle comes in more than one size */
  seatOptions?: number[];
  luggage: string;
  ac: boolean;
  fuel?: string;
  bestFor: string;
  description: string;
  /** Path under /public, or "" for the placeholder */
  image: string;
  imageAlt: string;
  imageCredit?: ImageCredit;
};

const raw: unknown = json;
check(isObj(raw) && Array.isArray(raw.vehicles), FILE, "file", 'must look like { "vehicles": [ ... ] }');
check(isText(raw.note), FILE, "note", "must be non-empty text");

const seen = new Set<string>();
raw.vehicles.forEach((v: unknown, i: number) => {
  const at = `vehicles[${i}]`;
  check(isObj(v), FILE, at, "must be an object");
  checkText(v, ["id", "name", "label", "category", "luggage", "bestFor", "description", "imageAlt"], FILE, at);
  check(/^[a-z0-9-]+$/.test(String(v.id)), FILE, `${at}.id`, "use lowercase letters, numbers and dashes only");
  check(!seen.has(String(v.id)), FILE, `${at}.id`, `"${v.id}" is used twice`);
  seen.add(String(v.id));
  check(isPositive(v.seats), FILE, `${at}.seats`, "must be a number above 0");
  check(
    v.seatOptions === undefined || (Array.isArray(v.seatOptions) && v.seatOptions.every(isPositive)),
    FILE,
    `${at}.seatOptions`,
    "must be a list of seat numbers, e.g. [12, 16, 20]",
  );
  check(typeof v.ac === "boolean", FILE, `${at}.ac`, "must be true or false");
  check(v.fuel === undefined || isText(v.fuel), FILE, `${at}.fuel`, "must be text");
  check(isString(v.image), FILE, `${at}.image`, 'must be a path like "/images/fleet/sedan.jpg" or ""');
  if (v.imageCredit !== undefined) {
    check(isObj(v.imageCredit), FILE, `${at}.imageCredit`, "must be an object");
    checkText(v.imageCredit, ["author", "license", "licenseUrl", "source", "changes"], FILE, `${at}.imageCredit`);
  }
});

export const fleet = json.vehicles as Vehicle[];

export const fleetNote = json.note;

export const vehicleIds = new Set(fleet.map((v) => v.id));

export const getVehicle = (id: string | null | undefined) => fleet.find((v) => v.id === id);
