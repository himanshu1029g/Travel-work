import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  /** Two-digit section number, e.g. "01" */
  index: string;
  /** Short kicker label shown after the number */
  label: string;
  title: ReactNode;
  id: string;
  intro?: ReactNode;
  link?: { href: string; label: string };
  tone?: "light" | "dark";
  /** "split" puts the intro + link on the right on large screens; "stack" keeps everything in one column */
  layout?: "split" | "stack";
  className?: string;
};

/** Compact "screen" heading used by the home page sections: numbered kicker, big title, short intro. */
export function ScreenHeading({
  index,
  label,
  title,
  id,
  intro,
  link,
  tone = "light",
  layout = "split",
  className = "",
}: Props) {
  const dark = tone === "dark";
  const split = layout === "split";
  return (
    <div
      className={`reveal flex flex-col gap-2.5 sm:gap-4 ${split ? "lg:flex-row lg:items-end lg:justify-between lg:gap-12" : ""} ${className}`}
    >
      <div className="max-w-3xl">
        <p
          className={`mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${
            dark ? "text-sarson" : "text-sign"
          }`}
        >
          <span className="signage text-base tracking-normal">{index}</span>
          <span aria-hidden="true" className="inline-block h-0.5 w-8 rounded-full bg-sarson" />
          {label}
        </p>
        <h2
          id={id}
          className={`text-balance text-[1.85rem] font-extrabold leading-[1.05] sm:text-[2.5rem] lg:text-[2.85rem] ${
            dark ? "text-paper" : "text-asphalt"
          }`}
        >
          {title}
        </h2>
      </div>
      {(intro || link) && (
        <div className={`flex max-w-md flex-col gap-3 ${split ? "lg:items-start lg:pb-1" : ""}`}>
          {intro && <p className={`text-base sm:text-[1.05rem] ${dark ? "text-on-dark-muted" : "text-ink-muted"}`}>{intro}</p>}
          {link && (
            <Link
              href={link.href}
              className={`group inline-flex min-h-11 items-center gap-1.5 self-start font-bold underline-offset-4 hover:underline ${
                dark ? "text-sarson" : "text-sign"
              }`}
            >
              {link.label}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/** Section body sized as one desktop "screen": viewport height minus the 72px sticky header, content centred. */
export const screenClass = "flex flex-col justify-center py-12 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:py-12";
