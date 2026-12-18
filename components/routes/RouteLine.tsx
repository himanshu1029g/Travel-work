import { MapPin } from "lucide-react";

/** Decorative road between pickup and drop: start dot, lane dashes, orange pin. */
export function RouteLine({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <span aria-hidden="true" className={`flex items-center gap-2 ${className}`}>
      <span className={`size-3 shrink-0 rounded-full border-[3px] ${dark ? "border-paper" : "border-asphalt"}`} />
      <span
        className={`h-[3px] flex-1 rounded-full ${
          dark
            ? "bg-[repeating-linear-gradient(90deg,var(--color-sarson)_0_14px,transparent_14px_24px)]"
            : "bg-[repeating-linear-gradient(90deg,var(--color-asphalt)_0_14px,transparent_14px_24px)] opacity-70"
        }`}
      />
      <MapPin className="size-5 shrink-0 text-[#ff4b1f]" strokeWidth={2.5} />
    </span>
  );
}
