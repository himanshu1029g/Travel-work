/**
 * PLACEHOLDER — SAMPLE reviews written for layout only (isSample: true).
 * Replace with real customer reviews (with permission) before launch, or remove the section.
 */
export type Review = {
  name: string;
  place: string;
  trip: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  isSample: boolean;
};

export const reviews: Review[] = [
  {
    name: "Harpreet K.",
    place: "Model Town, Ludhiana",
    trip: "Ludhiana to Chandigarh Airport",
    rating: 5,
    text: "Flight was at 6 am, driver was outside at 2:45 sharp. Car was clean and he helped my father with the bags. Will book again.",
    isSample: true,
  },
  {
    name: "Rohit S.",
    place: "Sarabha Nagar",
    trip: "Ludhiana to Delhi, one way",
    rating: 5,
    text: "Booked on WhatsApp at night, got the fare in 10 minutes. Driver drove safely the whole way and stopped at Murthal for parathas.",
    isSample: true,
  },
  {
    name: "Gurmeet Singh",
    place: "Dugri",
    trip: "Tempo Traveller to Amritsar",
    rating: 5,
    text: "Fourteen of us went for darshan and Wagah. Seats were comfortable and the driver knew exactly where to park. Very reasonable.",
    isSample: true,
  },
  {
    name: "Neha M.",
    place: "BRS Nagar",
    trip: "Round trip to Shimla",
    rating: 4,
    text: "Family trip to Shimla and back. Driver was patient with all our stops and careful on the hill road. Only wish the AC was a bit stronger in the afternoon.",
    isSample: true,
  },
  {
    name: "Amandeep & family",
    place: "Jamalpur",
    trip: "Innova Crysta to Dharamshala",
    rating: 5,
    text: "First hill trip with our kids. The driver took the turns slowly and gave us good tips for McLeod Ganj. Felt safe throughout.",
    isSample: true,
  },
  {
    name: "Vikas Arora",
    place: "Civil Lines",
    trip: "Corporate, monthly",
    rating: 5,
    text: "We use them for client pickups from the station. Always on time, drivers are polite and the billing is simple.",
    isSample: true,
  },
];
