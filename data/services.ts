/** Services are edited in /content/services.json (see /content/README.md). */
import json from "@/content/services.json";
import { check, checkText, isObj, isTextList } from "@/lib/validate";

const FILE = "services.json";

/** `icon` is a key mapped to a Lucide icon in components/ui/IconByKey.tsx */
export type ServiceIconKey = "city" | "highway" | "plane" | "clock" | "briefcase" | "rings" | "users";
const iconKeys: string[] = ["city", "highway", "plane", "clock", "briefcase", "rings", "users"];
const tripTypes: string[] = ["one-way", "airport", "round-trip"];

export type Service = {
  id: string;
  title: string;
  /** Hinglish/Punjabi flavour line */
  kicker: string;
  short: string;
  long: string;
  points: string[];
  icon: ServiceIconKey;
  /** Pre-filled WhatsApp text for "Book on WhatsApp" */
  waText: string;
  /** Booking form trip type to preselect */
  tripType: "one-way" | "airport" | "round-trip";
};

const raw: unknown = json;
check(isObj(raw) && Array.isArray(raw.services), FILE, "file", 'must look like { "services": [ ... ] }');
raw.services.forEach((s: unknown, i: number) => {
  const at = `services[${i}]`;
  check(isObj(s), FILE, at, "must be an object");
  checkText(s, ["id", "title", "kicker", "short", "long", "waText"], FILE, at);
  check(isTextList(s.points), FILE, `${at}.points`, "must be a list of text lines");
  check(iconKeys.includes(String(s.icon)), FILE, `${at}.icon`, `must be one of: ${iconKeys.join(", ")}`);
  check(tripTypes.includes(String(s.tripType)), FILE, `${at}.tripType`, `must be one of: ${tripTypes.join(", ")}`);
});

export const services = json.services as Service[];
