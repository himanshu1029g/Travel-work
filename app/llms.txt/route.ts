/**
 * /llms.txt: a short plain-text summary of the business for AI assistants and search tools.
 * Everything comes from /content, so it stays up to date on every build.
 */
import { fareDisclaimer, fareRules } from "@/data/fares";
import { fleet } from "@/data/fleet";
import { getRoute, popularRouteSlugs, routeHubs, routes } from "@/data/routes";
import { services } from "@/data/services";
import { fullAddress, site, whatsapp } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain ASCII, so the file reads right even if the server sends no charset. */
const ascii = (t: string) =>
  t
    .replace(/₹/g, "Rs ")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E\n]/g, "");

const pages: [string, string][] = [
  ["Home", "/"],
  ["Book a cab on WhatsApp", "/book/"],
  ["Services", "/services/"],
  ["All routes with distance, time and fares", "/routes/"],
  ["Fare estimator", "/fare-estimator/"],
  ["Fleet", "/fleet/"],
  ["About us", "/about/"],
  ["FAQ", "/faq/"],
  ["Contact", "/contact/"],
];

export function GET() {
  const popular = popularRouteSlugs.map(getRoute).filter((r) => r !== undefined);
  const hubs = routeHubs.filter((h) => routes.some((r) => r.hub === h));
  const social = Object.entries(site.social).filter(([, link]) => link);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Based in ${site.address.city}, ${site.address.region}, ${site.address.countryName}. Founded in ${site.foundedYear} by ${site.founder.name}.`,
    "",
    "## Contact",
    "",
    `- Phone: ${site.phone.display}`,
    `- WhatsApp: ${whatsapp.display} (https://wa.me/${whatsapp.international})`,
    `- Email: ${site.email}`,
    `- Office: ${fullAddress}, ${site.address.countryName}`,
    `- Hours: ${site.hours.display}`,
    ...social.map(([name, link]) => `- ${name[0].toUpperCase()}${name.slice(1)}: ${link}`),
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.title}: ${s.short}`),
    "",
    "## Cars",
    "",
    ...fleet.map((v) => `- ${v.name} (${v.seatOptions && v.seatOptions.length > 1 ? `${v.seatOptions.join(", ")} seats` : `${v.seats} seats`}). Best for: ${v.bestFor}`),
    "",
    "## Fares",
    "",
    `- Included: ${fareRules.included.join("; ")}`,
    `- Extra: ${fareRules.extra.join("; ")}`,
    ...fareRules.notes.map((n) => `- ${n}`),
    `- ${fareDisclaimer}`,
    "",
    "## Routes",
    "",
    `${routes.length} one-way and round-trip routes, each with its own page. Trips start from ${hubs.slice(0, 5).join(", ")}${hubs.length > 5 ? ` and ${hubs.length - 5} more cities` : ""}. Popular routes:`,
    "",
    ...popular.map((r) => `- [${r.from} to ${r.to} taxi](${absoluteUrl(`/routes/${r.slug}/`)})`),
    "",
    "## Pages",
    "",
    ...pages.map(([name, path]) => `- [${name}](${absoluteUrl(path)})`),
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
  ];

  return new Response(ascii(lines.join("\n")), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
