/**
 * Phone, WhatsApp, email and social links are edited in /content/contact.json.
 * All other business details are edited in /content/site.json (see /content/README.md).
 * This file only loads and checks that JSON, and holds the site navigation.
 */
import contactJson from "@/content/contact.json";
import json from "@/content/site.json";
import { check, checkText, isNum, isObj, isPositive, isString, isTextList } from "@/lib/validate";

const FILE = "site.json";
const raw: unknown = json;

check(isObj(raw), FILE, "file", "must be a JSON object");
checkText(raw, ["siteUrl", "name", "shortName", "tagline", "taglinePa", "description", "priceRange"], FILE, "site");
check(!String(raw.siteUrl).endsWith("/"), FILE, "siteUrl", "must not end with a slash");
check(typeof raw.heroVideoAutoplay === "boolean", FILE, "heroVideoAutoplay", "must be true (video plays by itself) or false (video moves with the scroll)");
check(isPositive(raw.foundedYear) && Number.isInteger(raw.foundedYear), FILE, "foundedYear", "must be a year like 2015");
check(isObj(raw.founder), FILE, "founder", 'must look like { "name": "...", "role": "..." }');
checkText(raw.founder, ["name", "role"], FILE, "founder");
check(isObj(raw.address), FILE, "address", "is missing");
checkText(raw.address, ["street", "city", "region", "postalCode", "country", "countryName"], FILE, "address");
check(isObj(raw.hours), FILE, "hours", "is missing");
checkText(raw.hours, ["display", "short"], FILE, "hours");
check(isObj(raw.geo) && isNum(raw.geo.latitude) && isNum(raw.geo.longitude), FILE, "geo", "needs latitude and longitude numbers");
check(isTextList(raw.areaServed), FILE, "areaServed", "must be a list of place names");
check(isObj(raw.placeSuggestions), FILE, "placeSuggestions", "is missing");
check(isTextList(raw.placeSuggestions.stateCodes), FILE, "placeSuggestions.stateCodes", "must be a list of state codes");
check(isTextList(raw.placeSuggestions.popular), FILE, "placeSuggestions.popular", "must be a list of place names");

/* ---------- contact.json: one typed value each, every other format is worked out here ---------- */

const CONTACT = "contact.json";
const contact: unknown = contactJson;

/** The same number in the three formats the site needs. */
export type PhoneFormats = { international: string; tel: string; display: string };

/** "+91 98765 43210" -> digits for wa.me, a tel: value and a neat display text. */
function phoneFormats(v: unknown, key: string): PhoneFormats {
  const typed = isString(v) ? v.trim() : "";
  const digits = typed.replace(/\D/g, "");
  // a plain 10-digit Indian mobile also works: the +91 is added
  const international = !typed.startsWith("+") && /^[6-9]\d{9}$/.test(digits) ? `91${digits}` : digits;
  const indian = /^91([6-9]\d{4})(\d{5})$/.exec(international);
  check(
    /^\+?[\d\s()-]+$/.test(typed) && (indian || (typed.startsWith("+") && !digits.startsWith("91") && /^[1-9]\d{9,14}$/.test(digits))),
    CONTACT,
    key,
    'must be a full phone number with country code, like "+91 98765 43210"',
  );
  return {
    international,
    tel: `+${international}`,
    display: indian ? `+91 ${indian[1]} ${indian[2]}` : typed,
  };
}

/** A full https link, or "" to hide the icon. */
function socialLink(v: unknown, key: string) {
  const link = isString(v) ? v.trim() : null;
  check(link === "" || (link && /^https:\/\/[^\s/]+\.\S+$/.test(link)), CONTACT, key, 'must be a full link starting with https://, or "" to hide the icon');
  return link;
}

check(isObj(contact), CONTACT, "file", "must be a JSON object");
checkText(contact, ["phone", "email"], CONTACT, "contact");
check(isString(contact.whatsapp), CONTACT, "whatsapp", 'must be a phone number, or "" to use the same number as "phone"');
const email = String(contact.email).trim();
check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), CONTACT, "email", 'must be an email address, like "name@example.com"');

const phone = phoneFormats(contact.phone, "phone");

/** The WhatsApp number; the same as the phone unless contact.json gives a separate one. */
export const whatsapp: PhoneFormats = contact.whatsapp.trim() === "" ? phone : phoneFormats(contact.whatsapp, "whatsapp");

export type SiteInfo = typeof json & {
  phone: PhoneFormats;
  email: string;
  social: { facebook: string; instagram: string };
};

export const site: SiteInfo = {
  ...json,
  phone,
  email,
  social: {
    facebook: socialLink(contact.facebook, "facebook"),
    instagram: socialLink(contact.instagram, "instagram"),
  },
};

export const SITE_URL = site.siteUrl;

/**
 * Social links that open a real profile, for Google and /llms.txt. A bare home page such as
 * "https://www.facebook.com/" still shows its icon in the footer but is not claimed as our profile.
 */
export const socialProfiles = Object.entries(site.social).filter(([, link]) => link && new URL(link).pathname.replace(/\/+$/, "") !== "");

/** Full years in business, worked out at build time from foundedYear. */
export const yearsInBusiness = new Date().getFullYear() - site.foundedYear;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export type NavItem = { href: string; label: string };

/** Main navigation (header + mobile menu). */
export const mainNav: NavItem[] = [
  { href: "/services/", label: "Services" },
  { href: "/fleet/", label: "Fleet" },
  { href: "/routes/", label: "Routes" },
  { href: "/fare-estimator/", label: "Fare estimator" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export const legalNav: NavItem[] = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms & Conditions" },
];
