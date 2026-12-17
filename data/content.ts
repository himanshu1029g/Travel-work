/**
 * Home page and About page copy, edited in /content/home.json and /content/about.json
 * (see /content/README.md).
 */
import home from "@/content/home.json";
import about from "@/content/about.json";
import { check, checkText, isNum, isObj, isString, isText, isTextList } from "@/lib/validate";
import { site, yearsInBusiness } from "./site";
import { routes } from "./routes";
import { fleet } from "./fleet";

/* ---------- stats ---------- */

/** "years", "founded", "routes" and "vehicles" are worked out from the other JSON files. */
const statTokens = ["years", "founded", "routes", "vehicles"] as const;

export type Stat = { value: number; suffix: string; label: string; /** show without a thousands comma (years) */ plain?: boolean };

function checkStats(v: unknown, file: string) {
  check(Array.isArray(v), file, "stats", "must be a list");
  v.forEach((s, i) => {
    check(isObj(s), file, `stats[${i}]`, "must be an object");
    checkText(s, ["label"], file, `stats[${i}]`);
    check(isString(s.suffix), file, `stats[${i}].suffix`, 'must be text (can be "")');
    check(
      isNum(s.value) || (statTokens as readonly unknown[]).includes(s.value),
      file,
      `stats[${i}].value`,
      `must be a number or one of: ${statTokens.join(", ")}`,
    );
  });
}

function resolveStats(list: { value: number | string; suffix: string; label: string }[]): Stat[] {
  return list.map((s) => {
    switch (s.value) {
      case "years":
        return { ...s, value: yearsInBusiness };
      case "founded":
        return { ...s, value: site.foundedYear, plain: true };
      case "routes":
        return { ...s, value: routes.length };
      case "vehicles":
        return { ...s, value: fleet.length };
      default:
        return { ...s, value: Number(s.value) };
    }
  });
}

/* ---------- home.json ---------- */

const H = "home.json";
const rawHome: unknown = home;
check(isObj(rawHome), H, "file", "must be a JSON object");
checkStats(rawHome.stats, H);
for (const key of ["trustChips", "whyUs", "howItWorks"]) {
  const list = rawHome[key];
  check(Array.isArray(list), H, key, "must be a list");
  list.forEach((item, i) => {
    check(isObj(item), H, `${key}[${i}]`, "must be an object");
    checkText(item, key === "trustChips" ? ["icon", "label"] : key === "whyUs" ? ["icon", "title", "text"] : ["title", "text"], H, `${key}[${i}]`);
  });
}

export const stats = resolveStats(home.stats);
export const trustChips = home.trustChips;
export const whyUs = home.whyUs;
export const howItWorks = home.howItWorks;

/* ---------- about.json ---------- */

const A = "about.json";
const rawAbout: unknown = about;
check(isObj(rawAbout), A, "file", "must be a JSON object");
for (const key of ["meta", "header", "story", "founder", "cta"]) check(isObj(rawAbout[key]), A, key, "is missing");
const ra = rawAbout as Record<string, Record<string, unknown>>;
checkText(ra.meta, ["title", "description"], A, "meta");
checkText(ra.header, ["eyebrow", "title", "intro"], A, "header");
checkText(ra.story, ["title"], A, "story");
check(isTextList(ra.story.paragraphs), A, "story.paragraphs", "must be a list of paragraphs");
checkText(ra.founder, ["eyebrow", "name", "role"], A, "founder");
check(isTextList(ra.founder.paragraphs), A, "founder.paragraphs", "must be a list of paragraphs");
checkText(ra.cta, ["title", "text"], A, "cta");
for (const key of ["story", "founder"] as const) {
  const img = ra[key].image;
  check(isObj(img) && isString(img.src) && isText(img.alt) && isText(img.label), A, `${key}.image`, 'must look like { "src": "", "alt": "...", "label": "..." }');
}
for (const key of ["timeline", "values"]) {
  const list = rawAbout[key];
  check(Array.isArray(list), A, key, "must be a list");
  list.forEach((item, i) => {
    check(isObj(item), A, `${key}[${i}]`, "must be an object");
    checkText(item, key === "timeline" ? ["year", "title", "text"] : ["title", "text"], A, `${key}[${i}]`);
  });
}
checkStats(rawAbout.stats, A);
check(isTextList(rawAbout.driverStandards), A, "driverStandards", "must be a list of text lines");

export const aboutPage = { ...about, stats: resolveStats(about.stats) };
