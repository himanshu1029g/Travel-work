import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Desktop (md+): round WhatsApp + Call buttons stacked bottom-right.
 * Mobile (<md): a bottom action bar (Call · WhatsApp · Book). The layout adds
 * matching bottom padding so the bar never covers footer links or submit buttons.
 */
export function FloatingActions() {
  return (
    <>
      {/* Desktop stack */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${site.name} on WhatsApp`}
          className="pulse-ring group relative isolate grid size-14 place-items-center rounded-full bg-whatsapp text-asphalt shadow-[0_10px_24px_-8px_rgb(23_25_30/0.5)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <WhatsAppIcon className="size-7" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-asphalt px-3 py-1.5 text-sm font-semibold text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            WhatsApp us
          </span>
        </a>
        <a
          href={telLink}
          aria-label={`Call ${site.name} on ${site.phone.display}`}
          className="group relative grid size-14 place-items-center rounded-full bg-sarson text-asphalt shadow-[0_10px_24px_-8px_rgb(23_25_30/0.5)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <Phone className="size-6" aria-hidden="true" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-asphalt px-3 py-1.5 text-sm font-semibold text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {site.phone.display}
          </span>
        </a>
      </div>

      {/* Mobile bottom bar */}
      <nav
        aria-label="Quick actions"
        className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-asphalt-2 bg-asphalt pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-3">
          <li>
            <a href={telLink} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-semibold text-paper active:bg-asphalt-2">
              <Phone className="size-5 text-sarson" aria-hidden="true" />
              Call
            </a>
          </li>
          <li>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-16 flex-col items-center justify-center gap-0.5 bg-whatsapp text-sm font-bold text-asphalt active:brightness-95"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
          </li>
          <li>
            <Link href="/book/" className="flex min-h-16 flex-col items-center justify-center gap-0.5 bg-sarson text-sm font-bold text-asphalt active:brightness-95">
              <CalendarCheck className="size-5" aria-hidden="true" />
              Book
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
