import type { Faq } from "@/data/faqs";

export type FaqTopicIcon = "booking" | "fares" | "trips" | "onboard" | "more";

export type FaqTopic = {
  id: string;
  label: string;
  blurb: string;
  icon: FaqTopicIcon;
  items: Faq[];
};

/**
 * Topics are worked out from the question text, so /content/faqs.json keeps its simple
 * { q, a } shape. A question goes to the first topic whose pattern matches; anything new
 * that matches none lands in "More questions". Order matters ("Who pays for tolls" is a fare
 * question, not a payment one).
 */
const TOPICS: { id: string; label: string; blurb: string; icon: FaqTopicIcon; match: RegExp }[] = [
  {
    id: "fares",
    label: "Fares & charges",
    blurb: "How the price is worked out, and what is extra.",
    icon: "fares",
    match: /\b(fare|fares|toll|tolls|one-way|price|cost|charges?)\b/i,
  },
  {
    id: "trips",
    label: "Airport & long trips",
    blurb: "Flight pickups, night drives and multi-day tours.",
    icon: "trips",
    match: /\b(airport|flight|night|several days|long trip|hills?|tour)\b/i,
  },
  {
    id: "onboard",
    label: "On board",
    blurb: "Luggage, child seats and comfort in the car.",
    icon: "onboard",
    match: /\b(luggage|bags?|child|seats?|pets?|smok\w*)\b/i,
  },
  {
    id: "booking",
    label: "Booking & payment",
    blurb: "Booking on WhatsApp, paying and cancelling.",
    icon: "booking",
    match: /\b(book\w*|pay\w*|cancel\w*|advance|upi)\b/i,
  },
];

const DISPLAY_ORDER = ["booking", "fares", "trips", "onboard"];

export function groupFaqs(faqs: Faq[]): FaqTopic[] {
  const groups: FaqTopic[] = TOPICS.map((t) => ({ id: t.id, label: t.label, blurb: t.blurb, icon: t.icon, items: [] }));
  const more: FaqTopic = { id: "more", label: "More questions", blurb: "Everything else riders ask us.", icon: "more", items: [] };
  for (const f of faqs) {
    const i = TOPICS.findIndex((t) => t.match.test(f.q));
    (i === -1 ? more : groups[i]).items.push(f);
  }
  // Shown in this order (booking reads best first); empty topics are dropped.
  const byId = new Map(groups.map((g) => [g.id, g]));
  return [...DISPLAY_ORDER.map((id) => byId.get(id)), more].filter((g): g is FaqTopic => !!g && g.items.length > 0);
}
