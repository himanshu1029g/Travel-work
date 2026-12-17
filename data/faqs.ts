/** FAQs are edited in /content/faqs.json (see /content/README.md). */
import json from "@/content/faqs.json";
import { check, checkFaqs, isObj, isPositive } from "@/lib/validate";

const FILE = "faqs.json";

export type Faq = { q: string; a: string };

const raw: unknown = json;
check(isObj(raw), FILE, "file", 'must look like { "homeCount": 5, "faqs": [ ... ] }');
checkFaqs(raw.faqs, FILE, "faqs");
check(isPositive(raw.homeCount), FILE, "homeCount", "must be a number above 0");

export const faqs: Faq[] = json.faqs;

/** Shown on the home page FAQ teaser */
export const homeFaqs = faqs.slice(0, json.homeCount);
