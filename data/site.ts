/**
 * Business details are edited in /content/site.json (see /content/README.md).
 * This file only loads and checks that JSON, and holds the site navigation.
 */
import json from "@/content/site.json";
import { check, checkText, isNum, isObj, isPositive, isText, isTextList } from "@/lib/validate";

const FILE = "site.json";
const raw: unknown = json;

check(isObj(raw), FILE, "file", "must be a JSON object");
checkText(raw, ["siteUrl", "name", "shortName", "tagline", "taglinePa", "description", "email", "priceRange"], FILE, "site");
check(!String(raw.siteUrl).endsWith("/"), FILE, "siteUrl", "must not end with a slash");
check(isPositive(raw.foundedYear) && Number.isInteger(raw.foundedYear), FILE, "foundedYear", "must be a year like 2001");
check(isObj(raw.founder), FILE, "founder", 'must look like { "name": "...", "role": "..." }');
checkText(raw.founder, ["name", "role"], FILE, "founder");
check(isObj(raw.phone), FILE, "phone", "is missing");
checkText(raw.phone, ["international", "tel", "display"], FILE, "phone");
check(/^\d{10,15}$/.test(String(raw.phone.international)), FILE, "phone.international", "digits only, with country code (e.g. 918559018327)");
check(isObj(raw.address), FILE, "address", "is missing");
checkText(raw.address, ["street", "city", "region", "postalCode", "country", "countryName"], FILE, "address");
check(isObj(raw.hours), FILE, "hours", "is missing");
checkText(raw.hours, ["display", "short"], FILE, "hours");
check(isObj(raw.geo) && isNum(raw.geo.latitude) && isNum(raw.geo.longitude), FILE, "geo", "needs latitude and longitude numbers");
check(isTextList(raw.areaServed), FILE, "areaServed", "must be a list of place names");
check(isObj(raw.social), FILE, "social", 'must look like { "facebook": "", "instagram": "" }');
check(isObj(raw.placeSuggestions), FILE, "placeSuggestions", "is missing");
check(isTextList(raw.placeSuggestions.stateCodes), FILE, "placeSuggestions.stateCodes", "must be a list of state codes");
check(isTextList(raw.placeSuggestions.popular), FILE, "placeSuggestions.popular", "must be a list of place names");
check(isText(raw.social.facebook) || raw.social.facebook === "", FILE, "social.facebook", 'must be a link or ""');
check(isText(raw.social.instagram) || raw.social.instagram === "", FILE, "social.instagram", 'must be a link or ""');

export type SiteInfo = Omit<typeof json, "social"> & { social: { facebook: string; instagram: string } };

export const site = json as SiteInfo;

export const SITE_URL = site.siteUrl;

/** Full years in business, worked out at build time from foundedYear. */
export const yearsInBusiness = new Date().getFullYear() - site.foundedYear;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export type NavItem = { href: string; label: string };

/** Main navigation (header + mobile menu). */
export const mainNav: NavItem[] = [
  { href: "/services/", label: "Services" },
  { href: "/fleet/", label: "Fleet" },
  { href: "/routes/", label: "Routes" },
  { href: "/fare-estimator/", label: "Fare Estimator" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export const legalNav: NavItem[] = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms & Conditions" },
];
