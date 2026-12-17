import { Building2, Camera, Car, MapPinned, UserRound, type LucideIcon } from "lucide-react";

const icons: Record<PlaceholderIcon, LucideIcon> = {
  camera: Camera,
  car: Car,
  person: UserRound,
  office: Building2,
  place: MapPinned,
};

export type PlaceholderIcon = "camera" | "car" | "person" | "office" | "place";

/**
 * On-brand stand-in for a photo that is not added yet. Keeps the layout steady
 * (fixed aspect ratio) and tells screen readers what will be shown here.
 */
export function ImagePlaceholder({
  label = "Photo coming soon",
  description,
  aspect = "4 / 3",
  icon = "camera",
  className = "",
}: {
  /** Visible caption */
  label?: string;
  /** What the photo will show, read by screen readers */
  description?: string;
  /** CSS aspect-ratio, e.g. "4 / 3" or "32 / 15" */
  aspect?: string;
  icon?: PlaceholderIcon;
  className?: string;
}) {
  const Icon = icons[icon];
  return (
    <div
      role="img"
      aria-label={description ? `${description}. ${label}` : label}
      style={{ aspectRatio: aspect }}
      className={`relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-sarson-deep/50 bg-sarson-soft p-4 text-center ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_16px,rgb(244_180_0/0.10)_16px_32px)]"
      />
      <span aria-hidden="true" className="relative grid size-14 place-items-center rounded-full bg-milestone shadow-[var(--shadow-stone)]">
        <Icon className="size-7 text-sign" />
      </span>
      <span aria-hidden="true" className="relative text-sm font-semibold text-ink-muted">
        {label}
      </span>
    </div>
  );
}

/** Shows the photo when `src` is set, otherwise the placeholder. */
export function PhotoOrPlaceholder({
  src,
  alt,
  label,
  aspect = "4 / 3",
  icon = "camera",
  className = "",
  width = 800,
  height = 600,
}: {
  src: string;
  alt: string;
  label?: string;
  aspect?: string;
  icon?: PlaceholderIcon;
  className?: string;
  width?: number;
  height?: number;
}) {
  if (!src) return <ImagePlaceholder label={label} description={alt} aspect={aspect} icon={icon} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: plain <img>, the client only adds a file and a path
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      style={{ aspectRatio: aspect }}
      className={`w-full rounded-2xl object-cover ${className}`}
    />
  );
}
