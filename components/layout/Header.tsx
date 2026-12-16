import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buttonClass } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <>
      {/* Utility strip (scrolls away; only the main bar is sticky) */}
      <div className="on-dark bg-asphalt text-paper">
        <Container className="flex min-h-10 items-center justify-between gap-4 text-sm">
          <p className="flex items-center gap-4 text-on-dark-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-sarson" aria-hidden="true" />
              <span>
                <span className="font-semibold text-paper">24x7</span>
                <span className="hidden sm:inline"> · open every day</span>
              </span>
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <MapPin className="size-4 text-sarson" aria-hidden="true" />
              {site.address.city}, {site.address.region}
            </span>
          </p>
          <div className="flex items-center gap-1">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-10 items-center gap-1.5 rounded-md px-2 font-semibold hover:text-sarson sm:inline-flex"
            >
              <WhatsAppIcon className="size-4 text-whatsapp" /> WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 font-bold tracking-wide hover:text-sarson"
            >
              <Phone className="size-4 text-sarson" aria-hidden="true" />
              <span className="sr-only">Call </span>
              {site.phone.display}
            </a>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <header className="sticky top-0 z-50 border-b border-paper-2 bg-paper/95 backdrop-blur-sm supports-[backdrop-filter]:bg-paper/85">
        <Container className="flex h-[4.5rem] items-center justify-between gap-3">
          <Logo preload />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/book/" className={buttonClass("primary", "md", "max-sm:hidden")}>
              Book a Ride
            </Link>
            <MobileMenu />
          </div>
        </Container>
      </header>
    </>
  );
}
