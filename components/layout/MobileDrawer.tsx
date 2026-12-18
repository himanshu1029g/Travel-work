"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buttonClass } from "@/components/ui/Button";

/** The slide-in menu panel. Loaded on demand (first open) so Framer Motion stays out of the initial bundle. */
export default function MobileDrawer({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string | null;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const close = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // simple focus trap
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const t = reduce ? { duration: 0 } : { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] as const };

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <m.div
              className="absolute inset-0 bg-asphalt/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={t}
              onClick={close}
              aria-hidden="true"
            />
            <m.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="on-dark absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto overscroll-contain bg-asphalt text-paper shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={t}
            >
              <div className="flex items-center justify-between border-b border-asphalt-2 px-5 py-3">
                <span className="signage text-xl font-extrabold text-sarson">Menu</span>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex size-12 items-center justify-center rounded-xl hover:bg-asphalt-2"
                >
                  <X className="size-6" aria-hidden="true" />
                  <span className="sr-only">Close menu</span>
                </button>
              </div>
              <nav aria-label="Mobile" className="px-3 py-4">
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/"
                      aria-current={pathname === "/" ? "page" : undefined}
                      className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold hover:bg-asphalt-2 aria-[current=page]:text-sarson"
                    >
                      Home
                    </Link>
                  </li>
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={pathname?.startsWith(item.href) ? "page" : undefined}
                        className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold hover:bg-asphalt-2 aria-[current=page]:text-sarson"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto space-y-3 border-t border-asphalt-2 p-5">
                <Link href="/book/" className={buttonClass("primary", "lg", "w-full")}>
                  Book a ride
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a href={telLink} className={buttonClass("outline-light", "md", "w-full")}>
                    <Phone className="size-4" aria-hidden="true" /> Call
                  </a>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("whatsapp", "md", "w-full")}
                  >
                    <WhatsAppIcon className="size-5" /> WhatsApp
                  </a>
                </div>
                <p className="text-center text-sm text-on-dark-muted">
                  {site.hours.display} <span className="block whitespace-nowrap">{site.phone.display}</span>
                </p>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
