import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, legalNav, mainNav, site } from "@/data/site";
import { routes } from "@/data/routes";
import { telLink, waLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";

const footerRoutes = routes.filter((r) => r.hub === "Ludhiana").slice(0, 8);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative bg-asphalt text-paper">
      <div aria-hidden="true" data-lane-scrub className="lane-dashes absolute inset-x-0 top-0" />
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:py-16">
        <div>
          <Logo tone="dark" className="-ml-1" />
          <p className="mt-4 max-w-xs text-on-dark-muted">
            Outstation and airport taxi from Ludhiana: one-way and round trips across North India. Clean cars,
            polite drivers, clear fares.
          </p>
          <p lang="pa" className="signage mt-4 text-xl font-bold text-sarson [text-transform:none]">
            {site.taglinePa}
          </p>
          <div className="mt-5 flex gap-2">
            {site.social.facebook && (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-xl bg-asphalt-2 hover:text-sarson"
              >
                <FacebookIcon className="size-5" />
                <span className="sr-only">Facebook</span>
              </a>
            )}
            {site.social.instagram && (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-xl bg-asphalt-2 hover:text-sarson"
              >
                <InstagramIcon className="size-5" />
                <span className="sr-only">Instagram</span>
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-sarson [font-stretch:100%]">
            Explore
          </h2>
          <ul className="mt-4 space-y-1">
            {[{ href: "/book/", label: "Book a Ride" }, ...mainNav].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center text-on-dark-muted hover:text-paper hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-sarson [font-stretch:100%]">
            Popular routes
          </h2>
          <ul className="mt-4 space-y-1">
            {footerRoutes.map((r) => (
              <li key={r.slug}>
                <Link href={`/routes/${r.slug}/`} className="inline-flex min-h-9 items-center text-on-dark-muted hover:text-paper hover:underline underline-offset-4">
                  {r.from} to {r.to} taxi
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-sarson [font-stretch:100%]">
            Head office
          </h2>
          <address className="mt-4 space-y-3 not-italic text-on-dark-muted">
            <p className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-sarson" aria-hidden="true" />
              <span>{fullAddress}</span>
            </p>
            <p className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-sarson" aria-hidden="true" />
              <span>{site.hours.display}</span>
            </p>
            <p>
              <a href={telLink} className="flex min-h-9 items-center gap-3 font-semibold text-paper hover:text-sarson">
                <Phone className="size-4 shrink-0 text-sarson" aria-hidden="true" />
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center gap-3 hover:text-paper">
                <WhatsAppIcon className="size-4 shrink-0 text-whatsapp" />
                WhatsApp {site.phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="flex min-h-9 items-center gap-3 break-all hover:text-paper">
                <Mail className="size-4 shrink-0 text-sarson" aria-hidden="true" />
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-asphalt-2">
        <Container className="flex flex-col gap-3 py-6 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}, {site.address.city}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center hover:text-paper hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
