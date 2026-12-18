/** Route search for the fare estimator. Pure functions, no React. */

export type SearchableRoute = { slug: string; from: string; to: string; hub: string };

/** [start, end) character positions to highlight */
export type Range = [number, number];

export type RouteMatch<T extends SearchableRoute> = { route: T; from: Range[]; to: Range[] };

/** Words people type around the city names; ignored when there is anything else to search for. */
const FILLER = new Set(["to", "from", "new", "taxi", "cab"]);

const WORD_CHAR = /[\p{L}\p{M}\p{N}]/u;

const normalise = (text: string) => text.normalize("NFC").toLowerCase();

type Folded = { text: string; at: number[]; wordStarts: Set<number> };

/** Lower case with spaces and punctuation removed; `at` maps each character back to the original text. */
function fold(original: string): Folded {
  let text = "";
  const at: number[] = [];
  const wordStarts = new Set<number>();
  let inWord = false;
  for (let i = 0; i < original.length; i++) {
    const isWord = WORD_CHAR.test(original[i]);
    if (isWord) {
      if (!inWord) wordStarts.add(text.length);
      text += original[i].toLowerCase();
      at.push(i);
    }
    inWord = isWord;
  }
  return { text, at, wordStarts };
}

const toRange = (f: Folded, start: number, length: number): Range => [f.at[start], f.at[start + length - 1] + 1];

/** Lower is better: whole name, start of the name, start of a word, anywhere. */
const TIER = { exact: 0, start: 1, word: 2, inside: 4, hub: 6 };

function findIn(f: Folded, word: string) {
  let best: { tier: number; index: number } | undefined;
  for (let i = f.text.indexOf(word); i !== -1; i = f.text.indexOf(word, i + 1)) {
    const tier =
      i === 0 ? (word.length === f.text.length ? TIER.exact : TIER.start) : f.wordStarts.has(i) ? TIER.word : TIER.inside;
    if (!best || tier < best.tier) best = { tier, index: i };
  }
  return best;
}

/** "ludhianadelhi" and "ludhianatodelhi": both names typed without a space. */
function findJoined(first: Folded, second: Folded, query: string): [Range[], Range[]] | undefined {
  for (const joiner of ["", "to"]) {
    const offset = first.text.length + joiner.length;
    if (query.length > offset && (first.text + joiner + second.text).startsWith(query)) {
      return [[toRange(first, 0, first.text.length)], [toRange(second, 0, query.length - offset)]];
    }
  }
}

function matchRoute<T extends SearchableRoute>(route: T, words: string[]): (RouteMatch<T> & { score: number }) | undefined {
  const from = fold(route.from);
  const to = fold(route.to);
  const hub = fold(route.hub);
  const match: RouteMatch<T> = { route, from: [], to: [] };
  const sides: string[] = [];
  let score = 0;

  for (const word of words) {
    const inFrom = findIn(from, word);
    const inTo = findIn(to, word);
    const tier = Math.min(inFrom?.tier ?? Infinity, inTo?.tier ?? Infinity);
    if (tier === Infinity) {
      if (hub.text.includes(word)) {
        score += TIER.hub;
        continue;
      }
      const joined = words.join("");
      const forward = findJoined(from, to, joined);
      if (forward) return { route, from: forward[0], to: forward[1], score: TIER.start };
      const backward = findJoined(to, from, joined);
      return backward && { route, from: backward[1], to: backward[0], score: TIER.word };
    }
    score += tier;
    if (inFrom?.tier === tier) match.from.push(toRange(from, inFrom.index, word.length));
    if (inTo?.tier === tier) match.to.push(toRange(to, inTo.index, word.length));
    if (inFrom?.tier !== inTo?.tier) sides.push(inFrom?.tier === tier ? "from" : "to");
  }

  // "ludhiana delhi" should list Ludhiana → Delhi before Delhi → Ludhiana
  if (sides.indexOf("to") !== -1 && sides.lastIndexOf("from") > sides.indexOf("to")) score += 0.5;
  return { ...match, score };
}

/** Search words in a query; empty when there is nothing to search for. */
export function queryWords(query: string) {
  const words = normalise(query).match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  const useful = words.filter((w) => !FILLER.has(w));
  return useful.length ? useful : words;
}

/** Routes that contain every word of the query, best match first. Ties: popular routes, then the given order. */
export function searchRoutes<T extends SearchableRoute>(routes: T[], query: string, popular: string[] = []): RouteMatch<T>[] {
  const words = queryWords(query);
  if (!words.length) return [];
  const rank = (slug: string) => (popular.includes(slug) ? popular.indexOf(slug) : popular.length);
  return routes
    .map((route) => matchRoute(route, words))
    .filter((hit) => hit !== undefined)
    .sort((a, b) => a.score - b.score || rank(a.route.slug) - rank(b.route.slug))
    .map(({ route, from, to }) => ({ route, from, to }));
}

/** The list for an empty search: popular routes first, then the rest by starting hub, A to Z. */
export function browseRoutes<T extends SearchableRoute>(routes: T[], popular: string[]) {
  const featured = popular.flatMap((slug) => routes.find((r) => r.slug === slug) ?? []);
  const groups = featured.length ? [{ label: "Popular routes", routes: featured }] : [];
  for (const hub of new Set(routes.map((r) => r.hub))) {
    const rest = routes
      .filter((r) => r.hub === hub && !featured.includes(r))
      .sort((a, b) => a.to.localeCompare(b.to, "en-IN"));
    if (rest.length) groups.push({ label: `${featured.length ? "More from" : "From"} ${hub}`, routes: rest });
  }
  return groups;
}

/** Splits text into plain and highlighted pieces. Overlapping ranges are merged. */
export function highlightParts(text: string, ranges: Range[]) {
  const parts: { text: string; hit: boolean }[] = [];
  let at = 0;
  for (const [start, end] of [...ranges].sort((a, b) => a[0] - b[0])) {
    const s = Math.max(start, at);
    if (end <= s) continue;
    if (s > at) parts.push({ text: text.slice(at, s), hit: false });
    parts.push({ text: text.slice(s, end), hit: true });
    at = end;
  }
  if (at < text.length) parts.push({ text: text.slice(at), hit: false });
  return parts;
}
