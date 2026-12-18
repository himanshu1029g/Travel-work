import { aliasesFor } from "./regions";
import type { RouteSummary } from "./summary";

export type Band = "near" | "mid" | "far";
export type Sort = "popular" | "distance" | "fare";
export type Filters = { q: string; from: string; type: "" | "outstation" | "airport"; band: "" | Band; sort: Sort };

export const noFilters: Filters = { q: "", from: "", type: "", band: "", sort: "popular" };

export const bands: { value: Band; label: string; test: (km: number) => boolean }[] = [
  { value: "near", label: "Up to 100 km", test: (km) => km <= 100 },
  { value: "mid", label: "100 to 200 km", test: (km) => km > 100 && km <= 200 },
  { value: "far", label: "Over 200 km", test: (km) => km > 200 },
];

export const sorts: { value: Sort; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "distance", label: "Shortest first" },
  { value: "fare", label: "Lowest fare" },
];

export const isFiltered = (f: Filters) => f.q.trim() !== "" || f.from !== "" || f.type !== "" || f.band !== "" || f.sort !== "popular";

/** Reads ?q=&from=&type=&km=&sort=; unknown values are ignored. */
export function parseFilters(search: string, hubs: string[]): Filters {
  const sp = new URLSearchParams(search);
  const type = sp.get("type");
  const band = sp.get("km");
  const sort = sp.get("sort");
  return {
    q: (sp.get("q") ?? "").slice(0, 80),
    from: hubs.find((h) => h.toLowerCase() === sp.get("from")?.toLowerCase()) ?? "",
    type: type === "outstation" || type === "airport" ? type : "",
    band: bands.find((b) => b.value === band)?.value ?? "",
    sort: sorts.find((s) => s.value === sort)?.value ?? "popular",
  };
}

export function filtersToQuery(f: Filters) {
  const sp = new URLSearchParams();
  if (f.q.trim()) sp.set("q", f.q.trim());
  if (f.from) sp.set("from", f.from);
  if (f.type) sp.set("type", f.type);
  if (f.band) sp.set("km", f.band);
  if (f.sort !== "popular") sp.set("sort", f.sort);
  return sp.toString();
}

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const filler = new Set(["to", "from", "taxi", "cab", "se", "and", "the", "ride", "one", "way"]);

const startsAny = (hay: string[], term: string) => hay.some((w) => w.startsWith(term));

const cmp: Record<Sort, (a: RouteSummary, b: RouteSummary) => number> = {
  popular: (a, b) => a.rank - b.rank || a.km - b.km || a.to.localeCompare(b.to),
  distance: (a, b) => a.km - b.km || a.rank - b.rank,
  fare: (a, b) => (a.fare ?? Infinity) - (b.fare ?? Infinity) || a.km - b.km,
};

export const sortRoutes = (list: RouteSummary[], sort: Sort) => [...list].sort(cmp[sort]);

/**
 * Every typed word must start a word of the pickup or drop name (or a known other spelling),
 * in any order: "delhi ludhiana", "Ludhiana to Delhi" and "airport chandi" all work.
 * With the default sort, trips in the direction that was typed come first.
 */
export function applyFilters(all: RouteSummary[], f: Filters) {
  const terms = words(f.q).filter((t) => !filler.has(t));
  const band = bands.find((b) => b.value === f.band);

  const scored = all.flatMap((r) => {
    if (f.from && r.hub !== f.from) return [];
    if (f.type && (f.type === "airport") !== r.airport) return [];
    if (band && !band.test(r.km)) return [];
    const from = words(`${r.from} ${aliasesFor(r.from)}`);
    const to = words(`${r.to} ${aliasesFor(r.to)} ${r.airport ? "airport" : ""}`);
    if (!terms.every((t) => startsAny(from, t) || startsAny(to, t))) return [];
    let score = 0;
    if (terms.length === 1) score = startsAny(to, terms[0]) ? 0 : 1;
    if (terms.length > 1) score = startsAny(from, terms[0]) && startsAny(to, terms[terms.length - 1]) ? 0 : 1;
    return [{ r, score }];
  });

  return scored
    .sort((a, b) => (f.sort === "popular" ? a.score - b.score : 0) || cmp[f.sort](a.r, b.r))
    .map((s) => s.r);
}
