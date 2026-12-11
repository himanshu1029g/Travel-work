"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";

/** Desktop nav. Client only for the active-page highlight (aria-current). */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-0.5">
      {mainNav.map((item) => {
        const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
        const hideOnLg = item.href === "/about/" || item.href === "/faq/";
        return (
          <li key={item.href} className={hideOnLg ? "hidden xl:block" : undefined}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex min-h-11 items-center rounded-lg px-2.5 text-[0.95rem] font-semibold transition-colors hover:bg-paper-2 ${
                active ? "text-asphalt" : "text-asphalt/80"
              }`}
            >
              {item.label}
              {active && (
                <span aria-hidden="true" className="absolute inset-x-2.5 bottom-1.5 h-[3px] rounded-full bg-sarson" />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
