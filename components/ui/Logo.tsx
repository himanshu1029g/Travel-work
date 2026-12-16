import Image from "next/image";
import Link from "next/link";

/**
 * Brand logo (yellow speed-"S" mark + "sakshi" wordmark + TAXI SERVICE pill).
 * - tone="light" (default): asphalt wordmark, for the paper header and light sections.
 * - tone="dark": original cream wordmark, for the footer and dark sections.
 * SVGs are served as-is (next/image skips optimisation for .svg automatically).
 * Intrinsic size 332x120 keeps the aspect ratio, so there is no layout shift.
 */
export function Logo({
  tone = "light",
  className = "",
  preload = false,
}: {
  tone?: "light" | "dark";
  className?: string;
  preload?: boolean;
}) {
  const src = tone === "dark" ? "/images/logo/sakshi-logo-dark.svg" : "/images/logo/sakshi-logo-light.svg";
  return (
    <Link
      href="/"
      className={`group inline-flex min-h-11 items-center rounded-lg ${className}`}
      aria-label="Sakshi Taxi Service, home"
    >
      <Image
        src={src}
        alt="Sakshi Taxi Service"
        width={332}
        height={120}
        preload={preload}
        className="h-11 w-auto transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:h-12"
      />
    </Link>
  );
}
