import type { Vehicle } from "@/data/fleet";

/** Vehicle groups by seats, used by the fleet filter and the "which car" guide. */
export const fleetGroups = [
  {
    id: "cars",
    label: "Cars",
    tip: "Solo and couple trips, business travel and airport drops with two suitcases.",
    fits: (v: Vehicle) => v.seats <= 4,
  },
  {
    id: "family",
    label: "MUVs & SUVs",
    tip: "Families and small groups. Pick an Innova when there are many bags or the road goes into the hills.",
    fits: (v: Vehicle) => v.seats > 4 && v.seats <= 8,
  },
  {
    id: "groups",
    label: "Group vans",
    tip: "Yatras, baraat and tours: one van with push-back seats keeps everyone together.",
    fits: (v: Vehicle) => v.seats > 8,
  },
] as const;

export const groupOf = (v: Vehicle) => (fleetGroups.find((g) => g.fits(v)) ?? fleetGroups[0]).id;
