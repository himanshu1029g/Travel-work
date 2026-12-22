import type { Metadata } from "next";
import { SITE_URL, fullAddress, site, socialProfiles } from "@/data/site";
import { services } from "@/data/services";
import type { Faq } from "@/data/faqs";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type PageMetaInput = {
  title: string;
  description: string;
  /** path with trailing slash, e.g. "/about/" */
  path: string;
  /** set true for the home page so the title template is not applied */
  absoluteTitle?: boolean;
};

/** Per-page metadata: unique title + description, canonical, Open Graph and Twitter. */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: site.name,
      title: ogTitle,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}, Ludhiana` }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

/* ---------------- JSON-LD builders ---------------- */

export function localBusinessJsonLd() {
  // only real profile pages, never an empty link or a bare home page
  const sameAs = socialProfiles.map(([, link]) => link);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    telephone: site.phone.tel,
    email: site.email,
    image: absoluteUrl("/og-image.png"),
    logo: absoluteUrl("/images/logo/sakshi-logo-light.svg"),
    priceRange: site.priceRange,
    foundingDate: String(site.foundedYear),
    founder: { "@type": "Person", name: site.founder.name },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Taxi services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "TaxiService", name: s.title, description: s.short },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
    hasMap: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}`,
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A place for areaServed: airports as Airport, everything else as City. */
export function placeJsonLd(name: string) {
  return /\bairport\b/i.test(name) ? { "@type": "Airport", name } : { "@type": "City", name };
}

export type ServiceOffer = { name: string; price: number };

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
  serviceType?: string;
  /** Fixed fares in rupees, shown as schema.org Offers */
  offers?: ServiceOffer[];
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: opts.name,
    description: opts.description,
    url,
    ...(opts.serviceType ? { serviceType: opts.serviceType } : {}),
    provider: { "@id": `${SITE_URL}/#business`, "@type": "LocalBusiness", name: site.name, telephone: site.phone.tel },
    areaServed: (opts.areaServed ?? [site.address.city]).map(placeJsonLd),
    ...(opts.offers?.length
      ? {
          offers: opts.offers.map((o) => ({
            "@type": "Offer",
            name: o.name,
            price: o.price,
            priceCurrency: "INR",
            url,
          })),
        }
      : {}),
  };
}

/** Lets Google show the business name as the site name in results (home page only). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}
