import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, legalNav, mainNav, site, whatsapp } from "@/data/site";
import { getRoute, popularRouteSlugs } from "@/data/routes";
import { telLink, waLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { FooterRoad } from "./FooterRoad";

const footerRoutes = popularRouteSlugs.map(getRoute).filter((r) => r !== undefined).slice(0, 8);

const linkClass =
  "inline-flex min-h-11 items-center text-on-dark-muted max-sm:leading-snug lg:min-h-9 transition-colors duration-150 hover:text-sarson";

function ColumnTitle({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.18em] text-paper [font-stretch:100%]">
      <span aria-hidden="true" className="inline-block h-1 w-5 rounded-full bg-sarson" />
      {children}
    </h2>
  );
}

const socialClass =
  "grid size-11 place-items-center rounded-xl border border-asphalt-3 text-paper transition-colors duration-150 hover:border-sarson hover:text-sarson";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-asphalt text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(244_180_0/0.1),transparent_65%)]"
      />

      <FooterRoad />

      <Container className="relative grid gap-8 pb-10 pt-8 sm:grid-cols-2 sm:gap-10 sm:pb-12 sm:pt-10 lg:grid-cols-[1.3fr_0.75fr_1.15fr_1.2fr] lg:gap-8 lg:pb-14">
        <div>
          <Logo tone="dark" className="-ml-1" />
          <p className="mt-4 max-w-xs text-[0.95rem] text-on-dark-muted">
            Outstation and airport taxi from Ludhiana since {site.foundedYear}: one-way and round trips across North
            India. Clean cars, polite drivers, clear fares.
          </p>
          <p lang="pa" className="signage mt-3 text-xl font-bold text-sarson [text-transform:none]">
            {site.taglinePa}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Link href="/book/" className={buttonClass("primary", "md", "min-h-11 px-4")}>
              Book a ride <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            {site.social.facebook && (
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <FacebookIcon className="size-5" />
                <span className="sr-only">Facebook</span>
              </a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <InstagramIcon className="size-5" />
                <span className="sr-only">Instagram</span>
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <ColumnTitle>Explore</ColumnTitle>
          <ul className="mt-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4">
            {[{ href: "/book/", label: "Book a ride" }, ...mainNav].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <ColumnTitle>Popular routes</ColumnTitle>
          <ul className="mt-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4">
            {footerRoutes.map((r) => (
              <li key={r.slug}>
                <Link href={`/routes/${r.slug}/`} className={`relative ${linkClass}`}>
                  {/* phones: only the destination is shown, so names fit two per row */}
                  <span>
                    <span className="max-sm:sr-only">{r.from} to </span>
                    {r.to}
                    <span className="max-sm:sr-only"> taxi</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColumnTitle>Head office</ColumnTitle>
          <address className="mt-4 space-y-2 not-italic max-lg:[&_p:nth-child(n+3)]:mt-0 text-on-dark-muted">
            <p className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-sarson" aria-hidden="true" />
              <span>{fullAddress}</span>
            </p>
            <p className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-sarson" aria-hidden="true" />
              <span>{site.hours.display}</span>
            </p>
            <p>
              <a href={telLink} className="flex min-h-11 items-center gap-3 font-semibold lg:min-h-9 text-paper transition-colors hover:text-sarson">
                <Phone className="size-4 shrink-0 text-sarson" aria-hidden="true" />
                {site.phone.display}
              </a>
            </p>
            <p>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3 transition-colors lg:min-h-9 hover:text-paper"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-whatsapp" />
                WhatsApp {whatsapp.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 break-all lg:min-h-9 transition-colors hover:text-paper">
                <Mail className="size-4 shrink-0 text-sarson" aria-hidden="true" />
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </Container>

      <div className="relative border-t border-asphalt-2">
        <Container className="flex flex-col gap-3 py-5 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-4">
            <p>
              &copy; {year} {site.name}, {site.address.city}. All rights reserved.
            </p>
            <p>
              Designed &amp; developed by{" "}
              <a
                href="https://github.com/himanshu1029g"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded font-semibold text-paper underline underline-offset-4 hover:text-sarson"
              >
                himanshu1029g<span className="sr-only"> (GitHub profile, opens in a new tab)</span>
              </a>
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 lg:min-h-9 hover:text-paper hover:underline">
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
