/**
 * Groups the /routes/ board by where a trip goes. Plain data, safe to import in client components.
 * A destination that is not listed here still shows up, under "More destinations", so a new
 * route in /content never needs a change in this file.
 */
export type RegionId = "gateway" | "tricity" | "doaba-majha" | "malwa" | "hills" | "rajasthan" | "uttar-pradesh" | "more" | "from-delhi" | "from-chandigarh" | "to-delhi" | "to-chandigarh" | "return";

export type Region = { id: RegionId; name: string; blurb: string };

/** In display order */
export const regions: Region[] = [
  { id: "gateway", name: "Delhi and airports", blurb: "Flights, trains and the capital" },
  { id: "tricity", name: "Chandigarh side", blurb: "Tricity, Ropar and Anandpur Sahib" },
  { id: "hills", name: "Hills and yatra", blurb: "Himachal, Jammu and the Ganga towns" },
  { id: "doaba-majha", name: "Doaba and Majha", blurb: "Jalandhar, Amritsar and up to Pathankot" },
  { id: "malwa", name: "Malwa", blurb: "Patiala, Bathinda and the south of Punjab" },
  { id: "rajasthan", name: "Rajasthan", blurb: "Forts, deserts and temple towns" },
  { id: "more", name: "More destinations", blurb: "Other places we drive to" },
  { id: "uttar-pradesh", name: "Delhi to Uttar Pradesh", blurb: "Agra, Lucknow, Ayodhya, Varanasi and more" },
  { id: "from-delhi", name: "From Delhi", blurb: "City and IGI Airport pickups" },
  { id: "to-delhi", name: "To Delhi", blurb: "Delhi city and IGI Airport, from all over Punjab" },
  { id: "from-chandigarh", name: "From Chandigarh", blurb: "Punjab, the hills and Delhi Airport" },
  { id: "to-chandigarh", name: "To Chandigarh", blurb: "From cities across Punjab" },
  { id: "return", name: "Other cities", blurb: "More trips that do not start in Ludhiana" },
];

const byDestination: Partial<Record<RegionId, string[]>> = {
  gateway: ["Delhi"],
  tricity: [
    "Chandigarh", "Mohali", "Kharar", "Zirakpur", "Dera Bassi", "Rajpura", "Fatehgarh Sahib", "Rupnagar", "Anandpur Sahib", "Nangal",
  ],
  hills: ["Shimla", "Manali", "Dharamshala", "Dalhousie", "Jammu", "Katra", "Haridwar", "Rishikesh", "Dehradun"],
  "doaba-majha": [
    "Jalandhar", "Phagwara", "Nawanshahr", "Hoshiarpur", "Kapurthala", "Sultanpur Lodhi", "Dasuya", "Mukerian", "Amritsar",
    "Tarn Taran", "Batala", "Gurdaspur", "Pathankot",
  ],
  rajasthan: [
    "Jaipur", "Ajmer", "Pushkar", "Udaipur", "Jodhpur", "Jaisalmer", "Bikaner", "Mount Abu", "Chittorgarh", "Sawai Madhopur",
    "Sri Ganganagar", "Hanumangarh", "Khatu Shyam", "Salasar Balaji",
  ],
  "uttar-pradesh": [
    "Lucknow", "Agra", "Mathura", "Vrindavan", "Ayodhya", "Varanasi", "Prayagraj", "Kanpur", "Aligarh", "Bareilly", "Moradabad",
    "Meerut", "Gorakhpur", "Saharanpur", "Muzaffarnagar", "Jhansi",
  ],
  malwa: [
    "Patiala", "Khanna", "Doraha", "Malerkotla", "Jagraon", "Moga", "Nabha", "Samana", "Sangrur", "Dhuri", "Sunam", "Barnala",
    "Bathinda", "Mansa", "Talwandi Sabo", "Faridkot", "Kotkapura", "Sri Muktsar Sahib", "Firozpur", "Zira", "Fazilka", "Abohar",
  ],
};

const regionByCity = new Map(
  Object.entries(byDestination).flatMap(([id, cities]) => cities.map((c) => [c.toLowerCase(), id as RegionId] as const)),
);

export function regionOf(route: { from: string; to: string; hub: string; fareType: string }, homeHub: string): RegionId {
  const region = regionByCity.get(route.to.toLowerCase());
  // Rajasthan and UP get their own groups, wherever the trip starts
  if (region === "rajasthan" || region === "uttar-pradesh") return region;
  if (route.hub !== homeHub) {
    if (route.hub === "Delhi") return "from-delhi";
    if (route.hub === "Chandigarh") return "from-chandigarh";
    if (/^delhi\b/i.test(route.to)) return "to-delhi";
    if (/^chandigarh\b/i.test(route.to)) return "to-chandigarh";
    return "return";
  }
  if (route.fareType === "airport") return "gateway";
  return region ?? "more";
}

/** Other names and spellings people type for a city (matched by the route search) */
const aliases: Record<string, string> = {
  amritsar: "golden temple harmandir",
  ayodhya: "ram mandir faizabad",
  "khatu shyam": "khatushyam khatu shyamji sikar",
  "mount abu": "mt abu",
  prayagraj: "allahabad",
  "salasar balaji": "salasar",
  "sawai madhopur": "ranthambore ranthambhore",
  "sri ganganagar": "ganganagar",
  varanasi: "banaras benares kashi",
  vrindavan: "brindavan vrindaban",
  bathinda: "bhatinda",
  chandigarh: "tricity pgi",
  delhi: "new ncr",
  dharamshala: "dharamsala mcleodganj",
  "fatehgarh sahib": "sirhind",
  firozpur: "ferozepur ferozpur",
  haridwar: "hardwar",
  jalandhar: "jullundur jalandar",
  katra: "vaishno devi",
  malerkotla: "maler kotla",
  mohali: "sas nagar",
  nawanshahr: "nawanshahar sbs",
  rupnagar: "ropar",
  "sri muktsar sahib": "mukatsar",
  "talwandi sabo": "damdama",
};

export const aliasesFor = (city: string) =>
  Object.entries(aliases)
    .filter(([name]) => city.toLowerCase().startsWith(name))
    .map(([, a]) => a)
    .join(" ");
