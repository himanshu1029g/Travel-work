import { City } from "country-state-city";

const serviceAreas = ["PB", "CH", "HR", "HP", "DL", "JK", "UK", "RJ"];

const popularLocations = [
  "Ludhiana",
  "Ludhiana Railway Station",
  "Chandigarh",
  "Chandigarh Airport",
  "Mohali",
  "Zirakpur",
  "Jalandhar",
  "Amritsar",
  "Amritsar Airport",
  "Patiala",
  "Delhi",
  "Delhi Airport (IGI)",
  "Jammu",
  "Katra",
  "Dharamshala",
  "Shimla",
  "Manali",
];

export function getPlaceSuggestions() {
  const cities = serviceAreas.flatMap((stateCode) =>
    City.getCitiesOfState("IN", stateCode).map(({ name }) => name),
  );
  return [...new Set([...popularLocations, ...cities])].sort((a, b) => a.localeCompare(b, "en-IN"));
}
