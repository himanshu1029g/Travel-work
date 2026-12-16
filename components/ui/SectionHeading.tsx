import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** heading level for correct document outline */
  as?: "h2" | "h3";
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: H = "h2",
  tone = "light",
  align = "left",
  id,
  className = "",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] ${
            dark ? "text-sarson" : "text-sign"
          }`}
        >
          <span aria-hidden="true" className="inline-block h-1 w-6 rounded-full bg-sarson" />
          {eyebrow}
        </p>
      )}
      <H
        id={id}
        className={`text-[1.9rem] font-extrabold sm:text-4xl lg:text-[2.75rem] ${dark ? "text-paper" : "text-asphalt"}`}
      >
        {title}
      </H>
      {intro && (
        <p className={`mt-4 text-lg ${dark ? "text-on-dark-muted" : "text-ink-muted"}`}>{intro}</p>
      )}
    </div>
  );
}
