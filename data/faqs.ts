/**
 * FAQs are edited in /content/faqs.json (see /content/README.md).
 * Write {phone}, {whatsapp} or {email} in a question or answer to show the value from contact.json.
 */
import json from "@/content/faqs.json";
import { site, whatsapp } from "@/data/site";
import { check, checkFaqs, isObj, isPositive } from "@/lib/validate";

const FILE = "faqs.json";

export type Faq = { q: string; a: string };

const raw: unknown = json;
check(isObj(raw), FILE, "file", 'must look like { "homeCount": 5, "faqs": [ ... ] }');
checkFaqs(raw.faqs, FILE, "faqs");
check(isPositive(raw.homeCount), FILE, "homeCount", "must be a number above 0");

const placeholders: Record<string, string> = {
  phone: site.phone.display,
  whatsapp: whatsapp.display,
  email: site.email,
};

function fill(text: string, where: string) {
  return text.replace(/\{(\w*)\}/g, (found, key: string) => {
    check(Object.hasOwn(placeholders, key), FILE, where, `unknown placeholder ${found}, use {phone}, {whatsapp} or {email}`);
    return placeholders[key];
  });
}

export const faqs: Faq[] = json.faqs.map((f, i) => ({
  q: fill(f.q, `faqs[${i}].q`),
  a: fill(f.a, `faqs[${i}].a`),
}));

/** Shown on the home page FAQ teaser */
export const homeFaqs = faqs.slice(0, json.homeCount);
