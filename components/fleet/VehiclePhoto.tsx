import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

/**
 * Fills its (positioned) parent with the vehicle photo. Photos are 1200x750 and cover the frame;
 * an .svg is a drawn stand-in, so it is shown whole on a light panel and labelled as an illustration.
 */
export function VehiclePhoto({
  src,
  alt,
  label = true,
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  /** Show the small "Illustration" label on drawings (turn off for thumbnails) */
  label?: boolean;
  eager?: boolean;
  className?: string;
}) {
  if (!src) {
    return (
      <ImagePlaceholder
        label={label ? "Photo coming soon" : ""}
        description={alt}
        aspect="auto"
        icon="car"
        className={`absolute! inset-0 h-full rounded-none! border-0! ${label ? "" : "[&_svg]:size-5! [&>span:nth-of-type(2)]:size-8!"} ${className}`}
      />
    );
  }
  const drawing = src.endsWith(".svg");
  return (
    <span className={`absolute inset-0 block ${drawing ? "bg-sarson-soft" : "bg-asphalt-2"} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain <img>, the path comes from fleet.json */}
      <img
        src={src}
        alt={alt}
        width={drawing ? 320 : 1200}
        height={drawing ? 150 : 750}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full ${drawing ? "object-contain p-[8%]" : "object-cover"}`}
      />
      {drawing && label && (
        <span className="absolute bottom-3 right-3 rounded-md bg-milestone/90 px-2 py-0.5 text-xs font-semibold text-ink-muted">
          Illustration
        </span>
      )}
    </span>
  );
}
