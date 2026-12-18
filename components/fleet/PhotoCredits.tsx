import { ChevronDown } from "lucide-react";
import type { Vehicle } from "@/data/fleet";

/** Small disclosure naming the author, licence and source of every vehicle photo that is not ours. */
export function PhotoCredits({ vehicles }: { vehicles: Vehicle[] }) {
  const credited = vehicles.filter((v) => v.imageCredit);
  if (credited.length === 0) return null;
  return (
    <details id="photo-credits" className="group scroll-mt-24 border-t border-paper-2 text-sm text-ink-muted">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-asphalt [&::-webkit-details-marker]:hidden">
        Photo credits
        <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="grid gap-x-10 gap-y-3 pb-5 pt-1 sm:grid-cols-2 lg:grid-cols-3">
        {credited.map(({ id, name, imageCredit: c }) =>
          c ? (
            <li key={id} className="leading-relaxed">
              <span className="font-semibold text-asphalt">{name}:</span>{" "}
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-sign underline underline-offset-2">
                photo by {c.author}
              </a>
              ,{" "}
              <a href={c.licenseUrl} target="_blank" rel="license noopener noreferrer" className="text-sign underline underline-offset-2">
                {c.license}
              </a>
              . {c.changes}.
            </li>
          ) : null,
        )}
      </ul>
      <p className="pb-5">Edited CC BY-SA photos stay under the same licence.</p>
    </details>
  );
}
