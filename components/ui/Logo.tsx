import Link from "next/link";
import { MilestoneMark } from "./Icons";

/** Inline logo so the wordmark uses the site's loaded display font. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <Link
      href="/"
      className={`group inline-flex min-h-11 items-center gap-2.5 rounded-lg ${className}`}
      aria-label="Sakshi Taxi Service, home"
    >
      <MilestoneMark
        className="h-10 w-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
        body={dark ? "var(--color-paper)" : "var(--color-asphalt)"}
        lines={dark ? "var(--color-asphalt)" : "var(--color-paper)"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`signage text-[1.7rem] font-extrabold leading-[0.9] ${dark ? "text-paper" : "text-asphalt"}`}
        >
          Sakshi
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-bold tracking-[0.2em] ${dark ? "text-on-dark-muted" : "text-ink-muted"}`}
        >
          TAXI SERVICE
        </span>
      </span>
    </Link>
  );
}
