import { City } from "country-state-city";
import { site } from "./site";

/** Place suggestions for the booking forms. Edit the lists in /content/site.json → placeSuggestions. */
export function getPlaceSuggestions() {
  const { stateCodes, popular } = site.placeSuggestions;
  const cities = stateCodes.flatMap((stateCode) => City.getCitiesOfState("IN", stateCode).map(({ name }) => name));
  return [...new Set([...popular, ...cities])].sort((a, b) => a.localeCompare(b, "en-IN"));
}
