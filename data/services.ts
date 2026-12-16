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
  tripType: "one-way" | "airport" | "round-trip";
};

export const services: Service[] = [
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
    id: "corporate",
    title: "Corporate bookings",
    kicker: "Business, bina tension",
    short: "Airport pickups for clients and intercity travel for staff of Ludhiana businesses.",
    long: "Reliable cars for your guests and staff travelling to and from Ludhiana, with one point of contact on WhatsApp. Monthly billing available for regular accounts.",
    points: ["Client pickups from the airport", "Intercity office and plant visits", "Monthly billing on request"],
    icon: "briefcase",
    waText: "Hello Sakshi Taxi Service, I want to discuss corporate outstation / airport cab bookings.",
    tripType: "one-way",
  },
  {
    id: "wedding",
    title: "Wedding & event cabs",
    kicker: "Viah-shaadi di ronak",
    short: "Outstation baraat travel and airport pickups for wedding guests coming from afar.",
    long: "Destination wedding in another city or relatives flying in from abroad? We move the baraat and your guests between cities and airports, with multiple cars or Tempo Travellers coordinated on one WhatsApp group.",
    points: ["Outstation baraat and family travel", "Airport pickups for guests", "Multiple cars or Tempo Travellers"],
    icon: "rings",
    waText: "Hello Sakshi Taxi Service, I want to book outstation / airport cabs for a wedding or event.",
    tripType: "round-trip",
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
