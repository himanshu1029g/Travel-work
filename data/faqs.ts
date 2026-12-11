/** PLACEHOLDER — original FAQs. The client can edit answers to match their real policies. */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How do I book a taxi with Sakshi Taxi Service?",
    a: "Fill the short booking form on this website and tap the button. WhatsApp opens with your trip details already typed, you just press Send. You can also call us directly on +91 85590 18327, any time of day.",
  },
  {
    q: "How is the fare decided?",
    a: "The fare is a base fare plus a per-kilometre rate that depends on the car you choose and the type of trip (local, outstation or airport). Tolls, parking and state permits are extra. We always confirm the final fare on WhatsApp before the trip, so there are no surprises.",
  },
  {
    q: "Do you offer one-way outstation taxis?",
    a: "Yes. On popular routes such as Ludhiana to Chandigarh, Delhi and Amritsar you pay one-way fares, not the cost of the car's empty return.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Cash, UPI and bank transfer. For outstation trips we may ask for a small advance on UPI to confirm the booking, and the rest is paid at the end of the trip.",
  },
  {
    q: "Can you pick me up from the airport when my flight lands?",
    a: "Yes. Share your flight number and arrival time. The driver keeps an eye on delays and waits at the arrivals pickup point. We serve Chandigarh, Amritsar and Delhi (IGI) airports.",
  },
  {
    q: "Is it safe to travel at night?",
    a: "We run 24x7 and many of our trips are early-morning airport runs. Our drivers are experienced on Punjab highways, and you can share the driver's name and car number with your family before you start. Night charges may apply between 10 pm and 6 am.",
  },
  {
    q: "How much luggage can I carry?",
    a: "A sedan fits two large suitcases and a small bag. Ertiga and Kia Carens fit about three medium bags, and Innova Crysta takes four large bags. Tell us your bag count while booking and we will suggest the right car or add a roof carrier.",
  },
  {
    q: "Do you provide child seats?",
    a: "We can arrange a child seat on request for some cars, subject to availability. Please mention it in the notes when you book so we can confirm.",
  },
  {
    q: "What is your cancellation policy?",
    a: "You can cancel free of charge if you inform us well before the pickup time. For outstation trips cancelled at the last minute, a small part of the advance may be kept to cover the driver's time. We share the exact terms with your booking confirmation.",
  },
  {
    q: "Who pays for tolls and parking?",
    a: "Tolls, parking, state entry taxes and permits are paid on the way and are not included in the estimated fare. We tell you the expected amount for your route when we confirm the booking.",
  },
  {
    q: "What is included in the 8 hour / 80 km rental package?",
    a: "The car and driver are with you for up to 8 hours and 80 km within the city and nearby areas, ideal for shopping, weddings or meetings. Extra kilometres and extra hours are charged at the rates shown on the fare page.",
  },
  {
    q: "Can I book a car for a long trip of several days?",
    a: "Yes. For multi-day trips to the hills or across states, the same car and driver stay with you. A daily driver allowance and night halt charges are added, and we send you a full quote on WhatsApp first.",
  },
];

/** Shown on the home page FAQ teaser */
export const homeFaqs = faqs.slice(0, 5);
