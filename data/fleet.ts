/**
 * PLACEHOLDER fleet content. Replace descriptions / images with the real cars.
 * To use a real photo: drop it in /public/images/fleet/ and change `image` (any .jpg/.webp/.svg works).
 */

export type VehicleId =
  | "hatchback"
  | "sedan"
  | "ertiga"
  | "kia-carens"
  | "innova-crysta"
  | "tempo-traveller"
  | "urbania";

export type Vehicle = {
  id: VehicleId;
  name: string;
  /** Shown in dropdowns and WhatsApp messages */
  label: string;
  category: string;
  /** Passenger seats (driver not included). For multi-size vehicles this is the smallest. */
  seats: number;
  /** Available seat sizes, if the vehicle comes in more than one size */
  seatOptions?: number[];
  luggage: string;
  bestFor: string;
  description: string;
  image: string;
  imageAlt: string;
};

// PLACEHOLDER
export const fleet: Vehicle[] = [
  {
    id: "hatchback",
    name: "Hatchback",
    label: "Hatchback (4 seats)",
    category: "Economy",
    seats: 4,
    luggage: "2 small bags",
    bestFor: "Short intercity hops like Jalandhar or Chandigarh, solo or couple trips",
    description:
      "Swift, WagonR or similar. Light on your pocket for shorter one-way trips with light luggage.",
    image: "/images/fleet/hatchback.svg",
    imageAlt: "Illustration of a compact hatchback taxi",
  },
  {
    id: "sedan",
    name: "Sedan",
    label: "Sedan (4 seats)",
    category: "Comfort",
    seats: 4,
    luggage: "2 large + 1 small bag",
    bestFor: "Airport transfers, Chandigarh and Delhi trips, business travel",
    description:
      "Dzire, Etios or similar. A proper boot for suitcases and a smooth ride on the highway.",
    image: "/images/fleet/sedan.svg",
    imageAlt: "Illustration of a sedan taxi",
  },
  {
    id: "ertiga",
    name: "Maruti Ertiga",
    label: "Ertiga (6 seats)",
    category: "Family MUV",
    seats: 6,
    luggage: "3 medium bags",
    bestFor: "Families of 5 to 6, weddings, gurdwara visits",
    description:
      "Three rows with AC vents for the back seats. The usual pick for a family day trip.",
    image: "/images/fleet/ertiga.svg",
    imageAlt: "Illustration of a Maruti Ertiga multi-utility vehicle",
  },
  {
    id: "kia-carens",
    name: "Kia Carens",
    label: "Kia Carens (6 seats)",
    category: "Premium MUV",
    seats: 6,
    luggage: "3 medium bags",
    bestFor: "Long family drives that need a little more comfort",
    description:
      "Newer MUV with captain-style middle seats and a quiet cabin for longer highway hours.",
    image: "/images/fleet/kia-carens.svg",
    imageAlt: "Illustration of a Kia Carens multi-utility vehicle",
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    label: "Innova Crysta (7 seats)",
    category: "Premium SUV",
    seats: 7,
    luggage: "4 large bags",
    bestFor: "Hill trips, VIP guests, Delhi airport runs with lots of luggage",
    description:
      "The highway favourite of Punjab. Roomy, strong on hills and comfortable for a full day on the road.",
    image: "/images/fleet/innova-crysta.svg",
    imageAlt: "Illustration of a Toyota Innova Crysta",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller",
    label: "Tempo Traveller (12 seats)",
    category: "Group travel",
    seats: 12,
    seatOptions: [12, 17, 25],
    luggage: "Roof carrier + rear space",
    bestFor: "Group tours, baraat and wedding guests, pilgrimages",
    description:
      "Push-back seats and plenty of space for the whole group. Comes in 12, 17 and 25 seat sizes.",
    image: "/images/fleet/tempo-traveller.svg",
    imageAlt: "Illustration of a Tempo Traveller van",
  },
  {
    id: "urbania",
    name: "Force Urbania",
    label: "Urbania (12 seats)",
    category: "Luxury group",
    seats: 12,
    seatOptions: [12, 17],
    luggage: "Large rear luggage bay",
    bestFor: "Corporate groups, premium family tours, long multi-day trips",
    description:
      "The newer, quieter, more premium van with individual AC vents. Available in 12 and 17 seat sizes.",
    image: "/images/fleet/urbania.svg",
    imageAlt: "Illustration of a Force Urbania van",
  },
];

export const getVehicle = (id: string | null | undefined) =>
  fleet.find((v) => v.id === id);
