/**
 * Tiny build-time checks for the JSON files in /content.
 * If a file has a typo (missing field, wrong type, unknown car id...), the build stops
 * with a message that names the file and the exact place to fix.
 */
export function check(ok: unknown, file: string, where: string, problem: string): asserts ok {
  if (!ok) {
    throw new Error(
      `\n\nBad data in content/${file}\n  at ${where}: ${problem}\n  Fix this in the JSON file and run the build again.\n`,
    );
  }
}

export const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
export const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
/** A string that may be empty, e.g. an image path that is not added yet. */
export const isString = (v: unknown): v is string => typeof v === "string";
export const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
export const isPositive = (v: unknown): v is number => isNum(v) && v > 0;
export const isTextList = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);

/** Checks that each listed key holds non-empty text. */
export function checkText(obj: Record<string, unknown>, keys: string[], file: string, where: string) {
  for (const k of keys) check(isText(obj[k]), file, `${where}.${k}`, "must be non-empty text");
}

/** Checks a list of { q, a } questions. */
export function checkFaqs(v: unknown, file: string, where: string) {
  check(Array.isArray(v), file, where, "must be a list of questions");
  v.forEach((f, i) => {
    check(isObj(f), file, `${where}[${i}]`, 'must look like { "q": "...", "a": "..." }');
    checkText(f, ["q", "a"], file, `${where}[${i}]`);
  });
}
