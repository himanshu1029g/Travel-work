/** PLACEHOLDER service copy. `icon` is a key mapped to a Lucide icon in components/ui/IconByKey.tsx */
export type ServiceIconKey =
  | "city"
  | "highway"
  | "plane"
  | "clock"
  | "briefcase"
  | "rings"
  | "users";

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
  tripType: "one-way" | "airport" | "local" | "round-trip";
};

export const services: Service[] = [
  {
    id: "local",
    title: "Local city rides",
    kicker: "Shehar vich kithe vi",
    short: "Station, bus stand, hospital, market or a relative's house, anywhere in Ludhiana.",
    long: "From Ghumar Mandi to Ferozepur Road, our drivers know every chowk and shortcut in Ludhiana. Book a quick drop or keep the car for a few hours.",
    points: ["Railway station and bus stand drops", "Hospital visits (DMC, CMC, SPS, Fortis)", "Point-to-point or hourly"],
    icon: "city",
    waText: "Hello Sakshi Taxi Service, I want to book a local cab in Ludhiana.",
    tripType: "local",
  },
  {
    id: "outstation",
    title: "Outstation trips",
    kicker: "Lambi yatra, aaram naal",
    short: "One-way or round trips across Punjab, Himachal, J&K and Delhi.",
    long: "Chandigarh for the day, Amritsar for darshan, the hills for a holiday. Pay one-way fares on popular routes and take breaks wherever you like.",
    points: ["One-way fares on popular routes", "Round trips with waiting", "Hill-experienced drivers"],
    icon: "highway",
    waText: "Hello Sakshi Taxi Service, I want to book an outstation cab.",
    tripType: "one-way",
  },
  {
    id: "airport",
    title: "Airport transfers",
    kicker: "Flight time te, hamesha",
    short: "Chandigarh, Amritsar and Delhi airports, with pickup timed to your flight.",
    long: "Early-morning drops and pickups on landing. Share your flight number and we plan the pickup with buffer for traffic and the security queue.",
    points: ["Chandigarh, Amritsar, Delhi IGI", "Pickup on landing", "Space for big NRI suitcases"],
    icon: "plane",
    waText: "Hello Sakshi Taxi Service, I want to book an airport transfer.",
    tripType: "airport",
  },
  {
    id: "rental",
    title: "Rental packages",
    kicker: "8 ghante, 80 km",
    short: "Keep a car and driver for 8 hours / 80 km for shopping, meetings or functions.",
    long: "One fixed package for a full day of errands. Extra kilometres are charged at a simple per-km rate shown on our fare page.",
    points: ["8 hr / 80 km included", "Sedan to Urbania", "Clear extra-km rates"],
    icon: "clock",
    waText: "Hello Sakshi Taxi Service, I want to book an 8 hour / 80 km rental package.",
    tripType: "local",
  },
  {
    id: "corporate",
    title: "Corporate bookings",
    kicker: "Business, bina tension",
    short: "Client pickups, staff travel and monthly billing for Ludhiana businesses.",
    long: "Reliable cars for your guests and staff, with one point of contact on WhatsApp. Monthly billing available for regular accounts.",
    points: ["Client and guest pickups", "Factory and office visits", "Monthly billing on request"],
    icon: "briefcase",
    waText: "Hello Sakshi Taxi Service, I want to discuss corporate cab bookings.",
    tripType: "local",
  },
  {
    id: "wedding",
    title: "Wedding & event cabs",
    kicker: "Viah-shaadi di ronak",
    short: "Cars for the baraat, guest pickups from the station and airport, and family runs.",
    long: "From the milni to the doli, we keep your guests moving. Multiple cars or Tempo Travellers, coordinated on one WhatsApp group.",
    points: ["Multiple cars for guests", "Station and airport pickups", "Decorated car on request"],
    icon: "rings",
    waText: "Hello Sakshi Taxi Service, I want to book cabs for a wedding / event.",
    tripType: "local",
  },
  {
    id: "group",
    title: "Group travel",
    kicker: "Saari toli ikatthe",
    short: "Tempo Traveller and Urbania for 12 to 25 people: yatras, tours and college trips.",
    long: "Travel together in one vehicle with push-back seats and room for luggage. Ideal for pilgrimages, hill tours and team outings.",
    points: ["12, 17 and 25 seaters", "Pilgrimage and hill tours", "Experienced group drivers"],
    icon: "users",
    waText: "Hello Sakshi Taxi Service, I want to book a Tempo Traveller / Urbania for a group.",
    tripType: "round-trip",
  },
];
