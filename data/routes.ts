/**
 * Route pages (/routes/[slug]/). Copy is a PLACEHOLDER written to be unique per route —
 * the client can edit any text here. Distances come from /data/fares.ts (distancesKm).
 * Travel times are typical daytime estimates, not promises.
 */
import { distancesKm, type FareTripType } from "./fares";

export type RouteFaq = { q: string; a: string };

export type RouteInfo = {
  slug: string;
  from: string;
  to: string;
  /** Which rate column to use for the fare table */
  fareType: Extract<FareTripType, "outstation" | "airport">;
  /** Groups the routes index */
  hub: "Ludhiana" | "Delhi" | "Amritsar" | "Jalandhar";
  distanceKm: number;
  time: string;
  /** Short line for cards */
  summary: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  roadNotes: string;
  suits: string;
  tips: string[];
  faqs: RouteFaq[];
  related: string[];
  priority?: "required" | "extra";
};

type RouteInput = Omit<RouteInfo, "distanceKm">;

const routeList: RouteInput[] = [
  {
    slug: "ludhiana-to-chandigarh",
    from: "Ludhiana",
    to: "Chandigarh",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 2 hr 15 min",
    summary: "Daily office runs, PGI visits and Sector 17 shopping trips.",
    h1: "Ludhiana to Chandigarh Taxi",
    metaTitle: "Ludhiana to Chandigarh Taxi | One Way & Round Trip Cab",
    metaDescription:
      "Book a Ludhiana to Chandigarh taxi with a polite, experienced driver. Clean AC sedan, Ertiga or Innova, one way or round trip. Fare estimate and booking on WhatsApp.",
    intro:
      "Chandigarh is the trip we drive most often. Some passengers are heading to PGI for an appointment, some to the Secretariat, some just to spend a Sunday at Sukhna Lake. We pick you up from your door in Ludhiana and drop you right at the gate in Chandigarh, Mohali or Panchkula.",
    roadNotes:
      "Most drivers take the Samrala–Kharar road, a smooth four-lane stretch for most of the way. Morning traffic near Kharar flyover and the Mohali entry can add 20 to 30 minutes, so leave early if you have an appointment.",
    suits:
      "Patients and families going to PGI or Fortis, office goers, students heading back to Panjab University, and anyone who needs to be in Chandigarh and back the same day.",
    tips: [
      "For a PGI appointment, start from Ludhiana by 6:30 am to beat the OPD queue.",
      "A round trip with waiting is usually cheaper than two separate one-way bookings.",
      "Tell us the sector number and we will plan the fastest entry into the city.",
    ],
    faqs: [
      {
        q: "Can the driver wait while I finish my work in Chandigarh?",
        a: "Yes. Book it as a round trip and mention roughly how long you need. Waiting time is charged per minute after a short free window, and we tell you the rate before the trip.",
      },
      {
        q: "Do you drop in Mohali and Panchkula too?",
        a: "Yes, the same booking covers drops anywhere in the tricity. A far-end drop in Panchkula may add a few kilometres to the fare.",
      },
    ],
    related: ["ludhiana-to-chandigarh-airport", "ludhiana-to-zirakpur", "ludhiana-to-shimla", "ludhiana-to-patiala"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-delhi",
    from: "Ludhiana",
    to: "Delhi",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 5 hr 30 min",
    summary: "Straight down the GT Road to any address in Delhi NCR.",
    h1: "Ludhiana to Delhi Cab Service",
    metaTitle: "Ludhiana to Delhi Cab | One Way Taxi from Ludhiana",
    metaDescription:
      "Comfortable Ludhiana to Delhi cab on the GT Road. Sedan, Ertiga, Innova Crysta and Tempo Traveller with experienced highway drivers. Get a quote on WhatsApp.",
    intro:
      "A Ludhiana to Delhi drive is a long one, so the car and the driver matter. Our highway drivers do this run every week. They know the good dhabas, the toll lanes that move faster and the best time to cross Panipat.",
    roadNotes:
      "The route is the GT Road (NH 44) through Khanna, Rajpura, Ambala, Karnal and Panipat. It is a wide highway, but expect slow traffic around Murthal and the Delhi border at Singhu during peak hours.",
    suits:
      "Families visiting relatives in Delhi, business trips, embassy and visa appointments, and anyone carrying more luggage than a train allows.",
    tips: [
      "Leave Ludhiana before 5 am to reach central Delhi before office traffic.",
      "Toll charges on this route are extra and paid on the way, we share the expected amount when you book.",
      "For a visa appointment, keep your documents in the cabin, not in the boot.",
    ],
    faqs: [
      {
        q: "Is a one-way taxi from Ludhiana to Delhi available?",
        a: "Yes. One-way trips are our most common booking for Delhi. You only pay for your side of the journey.",
      },
      {
        q: "Do you stop for a meal break on the way?",
        a: "Yes, the driver will stop wherever you like. Most families choose a dhaba near Karnal or Murthal.",
      },
    ],
    related: ["ludhiana-to-delhi-airport", "delhi-to-ludhiana", "delhi-to-chandigarh", "ludhiana-to-chandigarh"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-amritsar",
    from: "Ludhiana",
    to: "Amritsar",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 2 hr 45 min",
    summary: "Darbar Sahib darshan, Wagah border and a day of Amritsari food.",
    h1: "Ludhiana to Amritsar Taxi",
    metaTitle: "Ludhiana to Amritsar Taxi | Golden Temple & Wagah Cab",
    metaDescription:
      "Book a Ludhiana to Amritsar taxi for Darbar Sahib, Wagah border or a family visit. One way or same-day round trip. Clean AC cabs, fares on WhatsApp.",
    intro:
      "Many of our passengers go to Amritsar for the early morning darshan at Sri Harmandir Sahib and come back the same evening. Others plan a full day with Jallianwala Bagh, the Wagah border ceremony and lunch in the old city. We plan the timings around what you want to see.",
    roadNotes:
      "The drive follows NH 44 through Phillaur, Phagwara, Jalandhar and Beas. It is a good four-lane road the whole way. The last stretch into the walled city is slow, so drivers usually park near the heritage street and you walk in.",
    suits:
      "Pilgrims and families, NRI visitors who want a comfortable day trip, and groups who want to see the Wagah retreat ceremony without rushing.",
    tips: [
      "For Wagah, reach the border by 3:30 pm in winter and 4:30 pm in summer.",
      "A same-day round trip with Darbar Sahib and Wagah fits comfortably in 12 to 14 hours.",
      "Carry a head covering for the Golden Temple; the driver can suggest parking close to the entrance.",
    ],
    faqs: [
      {
        q: "Can we cover the Golden Temple and Wagah border in one day?",
        a: "Yes. Leave Ludhiana around 6 am, spend the morning in the old city, and head to Wagah after lunch. You will be back in Ludhiana by late night.",
      },
      {
        q: "Is the Amritsar airport drop a different booking?",
        a: "It is a separate route with its own fare because the airport is outside the city. See our Ludhiana to Amritsar Airport page.",
      },
    ],
    related: ["ludhiana-to-amritsar-airport", "ludhiana-to-jalandhar", "jalandhar-to-amritsar", "amritsar-to-chandigarh"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-jalandhar",
    from: "Ludhiana",
    to: "Jalandhar",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 1 hr 15 min",
    summary: "A short hop for business, LPU, the cantonment or the railway station.",
    h1: "Ludhiana to Jalandhar Taxi",
    metaTitle: "Ludhiana to Jalandhar Taxi | Quick One Way Cab",
    metaDescription:
      "Quick Ludhiana to Jalandhar taxi for business, LPU or family visits. Hatchback, sedan or MUV with an experienced driver. Book in seconds on WhatsApp.",
    intro:
      "Jalandhar is close enough for a quick meeting and back. We drive traders heading to the sports goods market, students going to LPU in Phagwara, and families visiting relatives in the cantonment area.",
    roadNotes:
      "It is a straight run on NH 44 across the Sutlej bridge at Phillaur. Traffic usually moves well, though Phagwara crossing can slow down in the evening.",
    suits:
      "Business visitors, LPU students and parents, and anyone who wants a quick door-to-door ride instead of changing buses.",
    tips: [
      "A hatchback is enough for one or two people and keeps the fare low on this short route.",
      "For LPU, tell us the gate number so the driver drops you at the right side of campus.",
      "Evening return trips are quicker after 8 pm.",
    ],
    faqs: [
      {
        q: "Is there a minimum fare for such a short trip?",
        a: "The fare is the base fare plus kilometres, so short trips stay affordable. Use the fare estimator to see the indicative amount.",
      },
      {
        q: "Can you pick me up from Jalandhar for the return?",
        a: "Yes, book a round trip or a separate pickup. Just tell us the time and address.",
      },
    ],
    related: ["ludhiana-to-amritsar", "jalandhar-to-amritsar", "ludhiana-to-dharamshala", "ludhiana-to-jammu"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-jammu",
    from: "Ludhiana",
    to: "Jammu",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 5 hr 30 min",
    summary: "Jammu city, Katra base camp onward on request.",
    h1: "Ludhiana to Jammu Taxi",
    metaTitle: "Ludhiana to Jammu Taxi | Cab for Jammu & Katra Yatra",
    metaDescription:
      "Book a Ludhiana to Jammu taxi for family visits or the Vaishno Devi yatra via Katra. Comfortable MUVs and Tempo Travellers. Get your quote on WhatsApp.",
    intro:
      "Most of our Jammu trips are families starting the Mata Vaishno Devi yatra. We drive you to Jammu, or straight on to Katra, so you can rest in the car rather than changing trains and buses.",
    roadNotes:
      "The road goes up NH 44 via Jalandhar, Mukerian and Pathankot, then crosses into Jammu and Kashmir at Lakhanpur. Expect a short stop at the state entry check post.",
    suits:
      "Yatra groups and families, Army families visiting Jammu cantonment, and anyone who prefers a direct road trip over a night train.",
    tips: [
      "If you are going on to Katra, mention it while booking, it adds roughly 50 km.",
      "An Ertiga or Innova Crysta is the comfortable pick for a family of five with bags.",
      "Carry ID for every passenger for the check post at Lakhanpur.",
    ],
    faqs: [
      {
        q: "Will you take us to Katra directly?",
        a: "Yes. Tell us while booking and we will quote Ludhiana to Katra as one trip.",
      },
      {
        q: "Are J&K state permit charges included?",
        a: "Permit and toll charges are extra and shown separately in your quote so there are no surprises.",
      },
    ],
    related: ["ludhiana-to-dharamshala", "ludhiana-to-jalandhar", "ludhiana-to-amritsar", "ludhiana-to-manali"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-zirakpur",
    from: "Ludhiana",
    to: "Zirakpur",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 2 hr",
    summary: "Drops at Zirakpur, Dhakoli, Peer Muchalla and the airport road.",
    h1: "Ludhiana to Zirakpur Cab",
    metaTitle: "Ludhiana to Zirakpur Cab | Door to Door Taxi",
    metaDescription:
      "Ludhiana to Zirakpur cab for home visits, shopping or onward travel. Polite drivers, clean AC cars and clear fares. Book on WhatsApp in under a minute.",
    intro:
      "Zirakpur has grown into its own city of apartment towers, and many Ludhiana families now have relatives living there. We drop you right at your society gate in Zirakpur, Dhakoli, Peer Muchalla or Bhabat.",
    roadNotes:
      "Drivers usually go via Rajpura and the Zirakpur–Patiala road, or via Kharar depending on traffic. The Zirakpur flyover junction is busy in the evening, so plan a little extra time.",
    suits:
      "Family visits, house shifting days when you need an MUV with space, and travellers heading on to Panchkula or Kalka.",
    tips: [
      "Share your society name and tower number, Zirakpur addresses can be confusing.",
      "Going on to Shimla afterwards? Ask about a combined trip.",
      "An Ertiga fits extra bags on house-visit days.",
    ],
    faqs: [
      {
        q: "Is Zirakpur charged the same as Chandigarh?",
        a: "The distance is similar, so fares are close. The exact figure depends on your drop point; check the fare table below.",
      },
      {
        q: "Can I book a late-night return from Zirakpur?",
        a: "Yes, we run 24x7. Night charges may apply after 10 pm.",
      },
    ],
    related: ["ludhiana-to-chandigarh", "ludhiana-to-chandigarh-airport", "ludhiana-to-patiala", "ludhiana-to-shimla"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-dharamshala",
    from: "Ludhiana",
    to: "Dharamshala",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 5 hr",
    summary: "McLeod Ganj, Bhagsu and the cricket stadium, with hill-trained drivers.",
    h1: "Ludhiana to Dharamshala Taxi",
    metaTitle: "Ludhiana to Dharamshala Taxi | McLeod Ganj Hill Cab",
    metaDescription:
      "Hill trip from Ludhiana to Dharamshala and McLeod Ganj with drivers experienced on mountain roads. Innova, Ertiga and Tempo Traveller. Quote on WhatsApp.",
    intro:
      "Dharamshala is the easiest hill escape from Ludhiana, close enough for a long weekend. We send drivers who are used to mountain roads, so you can watch the Dhauladhar range instead of worrying about the bends.",
    roadNotes:
      "The common route is via Phagwara, Hoshiarpur and Gagret into Himachal, then up through Kangra. The last 40 km are hill roads with sharp turns; the climb to McLeod Ganj is steep and narrow.",
    suits:
      "Families and friends on a weekend break, cricket fans for a match at the HPCA stadium, and visitors to Norbulingka and the Dalai Lama temple.",
    tips: [
      "An Innova Crysta handles the climb to McLeod Ganj most comfortably with a full car.",
      "Himachal entry tax is collected at the border and is extra.",
      "Carry a light jacket even in summer, evenings get cool.",
    ],
    faqs: [
      {
        q: "Can the driver stay with us for the whole trip?",
        a: "Yes. For multi-day trips the driver stays with you and we add a small daily driver allowance, which we tell you upfront.",
      },
      {
        q: "Is a hatchback okay for Dharamshala?",
        a: "For two people with light bags it works, but for hills we recommend a sedan or bigger for comfort and power.",
      },
    ],
    related: ["ludhiana-to-manali", "ludhiana-to-shimla", "ludhiana-to-jammu", "ludhiana-to-jalandhar"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-patiala",
    from: "Ludhiana",
    to: "Patiala",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 2 hr 15 min",
    summary: "Punjabi University, Rajindra Hospital and old-city shopping.",
    h1: "Ludhiana to Patiala Taxi",
    metaTitle: "Ludhiana to Patiala Taxi | Affordable One Way Cab",
    metaDescription:
      "Book a Ludhiana to Patiala taxi for university, hospital or family visits. Clean AC cars and fair fares. One way or round trip, booked on WhatsApp.",
    intro:
      "From Punjabi University admissions to a check-up at Rajindra Hospital or a day shopping for Patiala salwar and juttis in Adalat Bazaar, there is always a reason to head to the royal city. We get you there and back without the bus-stand hassle.",
    roadNotes:
      "Drivers either take the Malerkotla–Nabha road or go via Khanna and Amloh, depending on the time of day. Both are two-to-four lane roads through farmland, smooth in daytime.",
    suits:
      "Students and parents, hospital visits, wedding shopping trips and family functions in Patiala.",
    tips: [
      "Adalat Bazaar parking fills up by noon, go early for shopping.",
      "For hospital visits, a round trip with waiting saves you a return search.",
      "Tell us if you want to stop at Gurdwara Dukhniwaran Sahib.",
    ],
    faqs: [
      {
        q: "Can you pick up from Patiala for the return?",
        a: "Yes, just add the return pickup time in your booking or message us when you are ready.",
      },
      {
        q: "Do you have cars for a wedding party going to Patiala?",
        a: "Yes, we can arrange several cars or a Tempo Traveller for wedding guests. See our services page.",
      },
    ],
    related: ["ludhiana-to-chandigarh", "ludhiana-to-zirakpur", "ludhiana-to-delhi", "delhi-to-chandigarh"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-chandigarh-airport",
    from: "Ludhiana",
    to: "Chandigarh Airport",
    fareType: "airport",
    hub: "Ludhiana",
    time: "about 2 hr 15 min",
    summary: "On-time drops and flight-tracked pickups at Chandigarh International Airport.",
    h1: "Ludhiana to Chandigarh Airport Taxi",
    metaTitle: "Ludhiana to Chandigarh Airport Taxi | On-Time Airport Cab",
    metaDescription:
      "Never miss a flight. Ludhiana to Chandigarh Airport taxi with early-morning pickups and return pickups on landing. Sedan to Innova. Book on WhatsApp.",
    intro:
      "Flights from Chandigarh airport leave early, and nobody wants to worry about the cab at 3 am. Give us your flight time and we work backwards to the right pickup time, with buffer for the security queue.",
    roadNotes:
      "The airport is on the Mohali side, reached via Kharar and the Airport Road. The road is good, but the last stretch has traffic signals and a long approach to the terminal.",
    suits:
      "Domestic and international flyers from Ludhiana, families seeing off NRIs, and business travellers on early flights.",
    tips: [
      "Book a pickup at least 4 hours before a domestic flight and 5 hours before an international one.",
      "Share your flight number for return pickups so the driver can adjust if it is delayed.",
      "Parking and terminal entry fees, if any, are extra.",
    ],
    faqs: [
      {
        q: "What if my return flight is delayed?",
        a: "Share your flight number and the driver tracks it. Reasonable delays are fine; very long waits may add a waiting charge.",
      },
      {
        q: "Will the driver help with luggage?",
        a: "Yes, our drivers help load and unload your bags at both ends.",
      },
    ],
    related: ["ludhiana-to-chandigarh", "ludhiana-to-amritsar-airport", "ludhiana-to-delhi-airport", "ludhiana-to-zirakpur"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-amritsar-airport",
    from: "Ludhiana",
    to: "Amritsar Airport",
    fareType: "airport",
    hub: "Ludhiana",
    time: "about 3 hr",
    summary: "Sri Guru Ram Dass Jee International Airport, popular for NRI flights.",
    h1: "Ludhiana to Amritsar Airport Taxi",
    metaTitle: "Ludhiana to Amritsar Airport Taxi | NRI Airport Pickup",
    metaDescription:
      "Ludhiana to Amritsar Airport cab for international and domestic flights. Big boots for NRI luggage, pickups on landing and 24x7 support on WhatsApp.",
    intro:
      "Amritsar airport is the gateway for many NRI families from the Doaba and Malwa regions. Whether you are flying out to Canada or welcoming someone home, we bring a car with enough boot space for the big suitcases.",
    roadNotes:
      "The drive goes up NH 44 to Amritsar and then around the city to Raja Sansi, where the airport is. It is a good road; the city bypass saves time compared with going through Amritsar.",
    suits:
      "NRI families, international flyers to Canada, the UK, Dubai and beyond, and relatives coming to receive them.",
    tips: [
      "International passengers often carry four or more large bags, choose an Innova Crysta or Ertiga with a roof carrier.",
      "Plan to reach the airport 3.5 hours before an international departure.",
      "For arrivals, the driver waits at the arrivals pickup area with a name card on request.",
    ],
    faqs: [
      {
        q: "Can you pick up our relatives arriving from abroad?",
        a: "Yes. Share the flight number and arrival time. The driver waits at the arrivals area and calls them when they are out.",
      },
      {
        q: "Do you have cars that fit six big suitcases?",
        a: "An Innova Crysta with a roof carrier or a Tempo Traveller is best for that much luggage. Tell us the bag count when booking.",
      },
    ],
    related: ["ludhiana-to-amritsar", "ludhiana-to-chandigarh-airport", "ludhiana-to-delhi-airport", "jalandhar-to-amritsar"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-delhi-airport",
    from: "Ludhiana",
    to: "Delhi Airport (IGI)",
    fareType: "airport",
    hub: "Ludhiana",
    time: "about 6 hr",
    summary: "All IGI terminals, with timing planned around your flight.",
    h1: "Ludhiana to Delhi Airport (IGI) Taxi",
    metaTitle: "Ludhiana to Delhi Airport Taxi | IGI Terminal 1, 2, 3 Cab",
    metaDescription:
      "Ludhiana to Delhi Airport (IGI) taxi for all terminals. Experienced highway drivers, roomy cars for international luggage. Fare estimate and booking on WhatsApp.",
    intro:
      "The drive to Delhi airport is the longest airport run we do, and it has to run on time. We plan the departure from Ludhiana around your flight, the GT Road traffic and the terminal you are flying from.",
    roadNotes:
      "The route follows the GT Road (NH 44) to Delhi, then the Urban Extension Road or the Outer Ring Road to the airport depending on the terminal. Traffic at the Delhi border is the main variable.",
    suits:
      "International flyers, families travelling with lots of luggage, and anyone whose flight is not available from Chandigarh or Amritsar.",
    tips: [
      "Keep a 7.5 to 8 hour window between pickup and an international departure.",
      "Tell us your terminal: T1 and T3 have different approach roads.",
      "Tolls on this route are extra; the total is shared with your quote.",
    ],
    faqs: [
      {
        q: "Which terminal do you drop at?",
        a: "Any terminal at IGI: T1, T2 or T3. Just mention it in your booking.",
      },
      {
        q: "Can you pick me up from Delhi airport to Ludhiana?",
        a: "Yes, we do return pickups from IGI. Share your flight number and the driver will be waiting.",
      },
    ],
    related: ["ludhiana-to-delhi", "delhi-to-ludhiana", "ludhiana-to-amritsar-airport", "ludhiana-to-chandigarh-airport"],
    priority: "required",
  },
  {
    slug: "ludhiana-to-shimla",
    from: "Ludhiana",
    to: "Shimla",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 5 hr",
    summary: "The Mall Road, Kufri and the toy-train hills, by road.",
    h1: "Ludhiana to Shimla Taxi",
    metaTitle: "Ludhiana to Shimla Taxi | Hill Station Cab from Ludhiana",
    metaDescription:
      "Plan a Ludhiana to Shimla taxi for a family holiday. Drivers used to hill roads, comfortable Innova and Ertiga, Tempo Traveller for groups. Quote on WhatsApp.",
    intro:
      "Shimla is the classic family holiday from Punjab. We take you up the hills in a car that suits the climb, with a driver who knows where to stop for chai and the view at Dharampur.",
    roadNotes:
      "Most trips go via Chandigarh and Kalka, then climb the four-lane highway towards Shimla. The last stretch into the city has heavy traffic on weekends, and Mall Road itself is closed to cars.",
    suits:
      "Family holidays, honeymoon couples, school and college groups, and weekend trips to Kufri and Chail.",
    tips: [
      "Start early on weekends to avoid the Parwanoo and Shoghi jams.",
      "Himachal entry tax and parking are extra.",
      "In winter, ask us about snow conditions before planning a Kufri visit.",
    ],
    faqs: [
      {
        q: "Can we keep the car for local sightseeing in Shimla?",
        a: "Yes. Book a multi-day trip and the same car and driver stay with you for Kufri, Chail or Narkanda.",
      },
      {
        q: "Which car is best for Shimla?",
        a: "For a family, an Ertiga or Innova Crysta. For a group of 10 or more, a Tempo Traveller.",
      },
    ],
    related: ["ludhiana-to-manali", "ludhiana-to-dharamshala", "ludhiana-to-chandigarh", "ludhiana-to-zirakpur"],
    priority: "extra",
  },
  {
    slug: "ludhiana-to-manali",
    from: "Ludhiana",
    to: "Manali",
    fareType: "outstation",
    hub: "Ludhiana",
    time: "about 8 to 9 hr",
    summary: "A full-day mountain drive to Kullu, Manali and Solang.",
    h1: "Ludhiana to Manali Taxi",
    metaTitle: "Ludhiana to Manali Taxi | Kullu Manali Trip by Cab",
    metaDescription:
      "Ludhiana to Manali taxi for family and group holidays. Mountain-experienced drivers, Innova Crysta and Tempo Traveller options. Get a full trip quote on WhatsApp.",
    intro:
      "Manali is a full day on the road, so we treat it like a proper journey: a comfortable car, an experienced hill driver, and breaks where you want them. Many families keep the car for the whole holiday to visit Solang Valley and Kullu.",
    roadNotes:
      "The route goes via Ropar, Kiratpur, Bilaspur, Mandi and Kullu along the Beas river. The new tunnels near Mandi have cut the time, but landslides in the monsoon can still cause delays.",
    suits:
      "Summer holidays, snow trips in winter, friends' groups and honeymooners.",
    tips: [
      "Leave Ludhiana by 5 am to reach Manali before dark.",
      "During monsoon (July to September), check road conditions with us before you start.",
      "Rohtang and Atal Tunnel trips need separate local permits.",
    ],
    faqs: [
      {
        q: "Can we do Ludhiana to Manali in one day?",
        a: "Yes, it is a long but doable single-day drive if you start early. For small children or elderly travellers we suggest a night halt at Mandi.",
      },
      {
        q: "Do you arrange round trips with sightseeing?",
        a: "Yes. Tell us the number of days and places, and we will send a full trip quote including driver allowance.",
      },
    ],
    related: ["ludhiana-to-shimla", "ludhiana-to-dharamshala", "ludhiana-to-jammu", "ludhiana-to-chandigarh"],
    priority: "extra",
  },
  {
    slug: "delhi-to-ludhiana",
    from: "Delhi",
    to: "Ludhiana",
    fareType: "outstation",
    hub: "Delhi",
    time: "about 5 hr 30 min",
    summary: "Coming home from Delhi or the airport, door to door.",
    h1: "Delhi to Ludhiana Taxi",
    metaTitle: "Delhi to Ludhiana Taxi | One Way Cab to Ludhiana",
    metaDescription:
      "Book a Delhi to Ludhiana taxi for a comfortable drive home. Pickup from any Delhi NCR address or IGI Airport. Experienced Ludhiana drivers, fares on WhatsApp.",
    intro:
      "Coming back to Ludhiana from Delhi after a wedding, a visa interview or a long flight? We send a Ludhiana driver to pick you up anywhere in Delhi NCR, so the ride home feels like it has already started.",
    roadNotes:
      "Pickups in South or West Delhi take the Outer Ring Road to the Singhu border, then the GT Road north through Panipat, Karnal and Ambala to Ludhiana.",
    suits:
      "Ludhiana families returning from Delhi, passengers landing at IGI, and business travellers wrapping up meetings in Gurugram or Noida.",
    tips: [
      "Afternoon departures from Delhi avoid the morning rush at the border.",
      "From IGI, share the flight number so the pickup time adjusts to delays.",
      "Gurugram and Noida pickups may add a few kilometres.",
    ],
    faqs: [
      {
        q: "Can you pick up from Gurugram or Noida?",
        a: "Yes. Pickups anywhere in Delhi NCR are fine; the quote adjusts to the extra distance.",
      },
      {
        q: "Is this cheaper as a one-way booking?",
        a: "Yes, we offer one-way fares on this route, so you do not pay for the car's empty return.",
      },
    ],
    related: ["ludhiana-to-delhi", "ludhiana-to-delhi-airport", "delhi-to-chandigarh", "ludhiana-to-chandigarh"],
    priority: "extra",
  },
  {
    slug: "delhi-to-chandigarh",
    from: "Delhi",
    to: "Chandigarh",
    fareType: "outstation",
    hub: "Delhi",
    time: "about 4 hr 30 min",
    summary: "A comfortable intercity ride to the tricity.",
    h1: "Delhi to Chandigarh Cab",
    metaTitle: "Delhi to Chandigarh Cab | One Way & Round Trip Taxi",
    metaDescription:
      "Delhi to Chandigarh cab with experienced highway drivers. Drops in Chandigarh, Mohali, Panchkula and Zirakpur. Sedan to Tempo Traveller. Book on WhatsApp.",
    intro:
      "We run regular trips between Delhi and Chandigarh for families, students and professionals. Whether it is a drop in Sector 35 or a society in Mohali, the car comes to your door at both ends.",
    roadNotes:
      "The drive follows the GT Road to Ambala, then turns towards Zirakpur and the Chandigarh entry. The Zirakpur junction is the main bottleneck, especially on Friday evenings.",
    suits:
      "Professionals shifting between the two cities, students heading back to Chandigarh colleges, and families visiting relatives.",
    tips: [
      "Leave Delhi before 7 am to clear the border and Panipat smoothly.",
      "Mohali and Panchkula drops are covered in the same booking.",
      "For groups, a Tempo Traveller is often cheaper per head than two cars.",
    ],
    faqs: [
      {
        q: "Do you also go from Chandigarh to Delhi?",
        a: "Yes, both directions are available. Just set the pickup and drop accordingly in the booking form.",
      },
      {
        q: "Is the fare different for Panchkula?",
        a: "Slightly, as Panchkula is a little further from the Zirakpur entry. We confirm the exact fare on WhatsApp.",
      },
    ],
    related: ["delhi-to-ludhiana", "ludhiana-to-chandigarh", "amritsar-to-chandigarh", "ludhiana-to-delhi"],
    priority: "extra",
  },
  {
    slug: "amritsar-to-chandigarh",
    from: "Amritsar",
    to: "Chandigarh",
    fareType: "outstation",
    hub: "Amritsar",
    time: "about 4 hr 30 min",
    summary: "Across Punjab from the holy city to the tricity.",
    h1: "Amritsar to Chandigarh Taxi",
    metaTitle: "Amritsar to Chandigarh Taxi | Cross-Punjab Cab Service",
    metaDescription:
      "Amritsar to Chandigarh taxi through Jalandhar and Ludhiana. Clean AC cabs, polite drivers and clear fares. Book your one-way or round-trip cab on WhatsApp.",
    intro:
      "This route crosses most of Punjab, passing right by Ludhiana, which is why we drive it often. Pilgrims returning from Darbar Sahib, students and families all use it to reach the tricity without changing buses.",
    roadNotes:
      "The drive runs on NH 44 through Beas, Jalandhar and Phagwara to Ludhiana, then on the Samrala–Kharar road into Chandigarh. A comfortable halfway break is usually taken near Ludhiana.",
    suits:
      "Pilgrims, students at Panjab University or Chitkara, and families travelling between the two cities.",
    tips: [
      "Ask for a short stop in Ludhiana if you want to pick someone up on the way.",
      "Morning departures from Amritsar reach Chandigarh before the evening rush.",
      "Mention your sector or society for an exact quote.",
    ],
    faqs: [
      {
        q: "Can I add a stop in Ludhiana on the way?",
        a: "Yes, a stop on the route is easy to add. Mention it in the notes when booking.",
      },
      {
        q: "Do you pick up from Amritsar airport for Chandigarh?",
        a: "Yes, share your flight details and we will plan the pickup from the airport.",
      },
    ],
    related: ["ludhiana-to-amritsar", "jalandhar-to-amritsar", "ludhiana-to-chandigarh", "delhi-to-chandigarh"],
    priority: "extra",
  },
  {
    slug: "jalandhar-to-amritsar",
    from: "Jalandhar",
    to: "Amritsar",
    fareType: "outstation",
    hub: "Jalandhar",
    time: "about 1 hr 30 min",
    summary: "A quick Doaba-to-Majha run for darshan or the airport side.",
    h1: "Jalandhar to Amritsar Taxi",
    metaTitle: "Jalandhar to Amritsar Taxi | Quick Golden Temple Cab",
    metaDescription:
      "Quick Jalandhar to Amritsar taxi for Darbar Sahib darshan, Wagah border or family visits. Clean cabs and experienced drivers. Book in seconds on WhatsApp.",
    intro:
      "Jalandhar to Amritsar is short enough for an evening darshan and back the same night. We also do this run for families heading to weddings and for passengers connecting to Amritsar airport.",
    roadNotes:
      "It is a straight drive on NH 44 past Kartarpur and the Beas river bridge. Traffic moves well; the only slow part is the final approach into the old city.",
    suits:
      "Evening darshan trips, wedding guests, and anyone who wants a quick ride without waiting at the bus stand.",
    tips: [
      "The Palki Sahib ceremony at night is worth timing your visit for.",
      "Stop at Beas if you want to visit the Dera on the way, just mention it.",
      "A hatchback or sedan is ideal for this short run.",
    ],
    faqs: [
      {
        q: "Can I do a same-day round trip?",
        a: "Yes, it is very common. Book it as a round trip and tell us roughly how long you will stay.",
      },
      {
        q: "Do you also go from Amritsar to Jalandhar?",
        a: "Yes, any direction works. Just set the pickup and drop in the form.",
      },
    ],
    related: ["ludhiana-to-amritsar", "ludhiana-to-jalandhar", "ludhiana-to-amritsar-airport", "amritsar-to-chandigarh"],
    priority: "extra",
  },
];

export const routes: RouteInfo[] = routeList.map((r) => ({
  ...r,
  distanceKm: distancesKm[r.slug] ?? 0,
}));

export const getRoute = (slug: string) => routes.find((r) => r.slug === slug);

export const routeHubs = ["Ludhiana", "Delhi", "Amritsar", "Jalandhar"] as const;

/** Featured on the home page */
export const popularRouteSlugs = [
  "ludhiana-to-chandigarh",
  "ludhiana-to-delhi",
  "ludhiana-to-amritsar",
  "ludhiana-to-jalandhar",
  "ludhiana-to-chandigarh-airport",
  "ludhiana-to-delhi-airport",
  "ludhiana-to-shimla",
  "ludhiana-to-dharamshala",
];
