/**
 * ONE place for business details. Change a value here and it updates everywhere
 * (header, footer, contact page, JSON-LD, WhatsApp links, sitemap, canonical URLs).
 */

// PLACEHOLDER: replace with the real domain once it is bought (no trailing slash).
export const SITE_URL = "https://www.example.com";

export const site = {
  name: "Sakshi Taxi Service",
  shortName: "Sakshi Taxi",
  tagline: "Ludhiana's trusted taxi, day and night",
  // Punjabi tagline used in the hero / footer (Gurmukhi): "Our ride, your trust"
  taglinePa: "ਸਾਡੀ ਸਵਾਰੀ, ਤੁਹਾਡਾ ਭਰੋਸਾ",
  description:
    "Outstation and airport taxi service from Ludhiana, Punjab. One-way and round trips in clean AC cabs with experienced drivers, clear fares and 24x7 booking on WhatsApp.",

  phone: {
    /** digits only, with country code — used for wa.me and tel: links */
    international: "918559018327",
    /** tel: link value */
    tel: "+918559018327",
    /** how the number is shown on screen */
    display: "+91 85590 18327",
  },

  // PLACEHOLDER: client will replace with the real email address.
  email: "testing@example.com",

  // NOTE: same as the reference site's address — client to confirm (see README "Open items").
  address: {
    street: "Street no 2, Bajra Colony, Rahon Road, Basti Jodhewal",
    city: "Ludhiana",
    region: "Punjab",
    postalCode: "141007",
    country: "IN",
    countryName: "India",
  },

  hours: {
    display: "Open 24 hours, 7 days a week",
    short: "24x7",
  },

  // PLACEHOLDER: approximate map position for Basti Jodhewal, Ludhiana. Replace with exact pin.
  geo: { latitude: 30.9254, longitude: 75.8807 },

  priceRange: "₹₹",

  areaServed: [
    "Ludhiana",
    "Chandigarh",
    "Mohali",
    "Zirakpur",
    "Jalandhar",
    "Amritsar",
    "Patiala",
    "Delhi",
    "Jammu",
    "Dharamshala",
    "Shimla",
    "Manali",
  ],

  // PLACEHOLDER: set to "" to hide a social link everywhere.
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;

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
