/** Pieces shared by the two hero films: ScrollFilm (moves with the scroll) and HeroVideo (plays by itself). */

/** Bump when the files in /public/images/hero-film are re-encoded. */
export const ASSET_VERSION = 2;
/** Phones get their own portrait crop (it follows the taxi); everything wider gets the 16:9 version. */
export const PORTRAIT = "(max-aspect-ratio: 2/3)";

/** True when the visitor asked for less data, or is on a 2G-class connection: the poster is enough. */
export function prefersLightPage() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  return Boolean(connection?.saveData || connection?.effectiveType?.endsWith("2g"));
}

/** First paint and reduced-motion fallback; the film covers it. `frame` uses that film frame instead of the poster. */
export function FilmPoster({ frame }: { frame?: number }) {
  const file = (size: "lg" | "sm") => {
    const path = frame ? `${size}/f${String(frame).padStart(3, "0")}` : size === "lg" ? "poster" : "poster-sm";
    return `/images/hero-film/${path}.webp?v=${ASSET_VERSION}`;
  };
  return (
    <picture>
      <source media={PORTRAIT} srcSet={file("sm")} />
      <img
        src={file("lg")}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[68%_50%] landscape:object-center [@media(max-aspect-ratio:2/3)]:object-center"
      />
    </picture>
  );
}

/** Dark gradients that keep the copy readable over a bright, sunny film. */
export function FilmScrims() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(23_25_30/0.88)_0%,rgb(23_25_30/0.62)_38%,rgb(23_25_30/0.05)_72%)] max-md:bg-[linear-gradient(180deg,rgb(23_25_30/0.85)_0%,rgb(23_25_30/0.55)_55%,rgb(23_25_30/0.15)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-asphalt/70 to-transparent" />
    </>
  );
}
