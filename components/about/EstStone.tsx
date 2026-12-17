import { site, yearsInBusiness } from "@/data/site";

/**
 * A GT Road style milestone ("the stone") reading EST. {foundedYear}. Used as the About page
 * header aside. Pure markup, the numbers come from /content/site.json.
 */
export function EstStone({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-52 lg:ml-auto lg:mr-0 ${className}`}>
      {/* soft shadow on the road */}
      <span aria-hidden="true" className="absolute -bottom-3 left-1/2 h-5 w-44 -translate-x-1/2 rounded-[50%] bg-black/40 blur-md" />
      <div className="milestone relative text-center text-asphalt">
        <div className="bg-sarson px-4 pb-3 pt-7">
          <p className="signage text-[0.8rem] font-bold tracking-[0.18em]">{site.address.city}</p>
        </div>
        <div className="px-4 pb-6 pt-4">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-ink-muted">Est.</p>
          <p className="signage text-6xl font-extrabold leading-none">{site.foundedYear}</p>
          <p className="mx-auto mt-3 w-fit rounded-full bg-asphalt px-3 py-1 text-xs font-bold text-paper">
            {yearsInBusiness}+ years on the road
          </p>
        </div>
      </div>
    </div>
  );
}
