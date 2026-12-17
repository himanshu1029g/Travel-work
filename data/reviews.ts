/**
 * Reviews are edited in /content/reviews.json (see /content/README.md).
 * The current ones are SAMPLES for layout only (isSample: true). Replace them with real
 * customer reviews (with permission) before launch, or remove the section.
 */
import json from "@/content/reviews.json";
import { check, checkText, isObj } from "@/lib/validate";

const FILE = "reviews.json";

export type Review = {
  name: string;
  place: string;
  trip: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  isSample: boolean;
};

const raw: unknown = json;
check(isObj(raw) && Array.isArray(raw.reviews), FILE, "file", 'must look like { "reviews": [ ... ] }');
raw.reviews.forEach((r: unknown, i: number) => {
  const at = `reviews[${i}]`;
  check(isObj(r), FILE, at, "must be an object");
  checkText(r, ["name", "place", "trip", "text"], FILE, at);
  check([1, 2, 3, 4, 5].includes(Number(r.rating)) && typeof r.rating === "number", FILE, `${at}.rating`, "must be a whole number from 1 to 5");
  check(typeof r.isSample === "boolean", FILE, `${at}.isSample`, "must be true or false");
});

export const reviews = json.reviews as Review[];
