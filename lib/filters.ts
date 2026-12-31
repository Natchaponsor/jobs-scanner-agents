import type { Filters } from "./types";

export const DEFAULT_FILTERS: Filters = {
  locationCountry: "United States",
  locationCity: "California",
  function: "Product Manager",
  yearsExperience: "3-5",
  jobType: "any",
  workMode: "any",
  workAuthorization: "any",
  industry: "any",
  search: "",
};

/** Every field wide open. Distinct from DEFAULT_FILTERS, which is the narrowed
 *  first-run view, so clearing really does show everything collected. */
export const NO_FILTERS: Filters = {
  locationCountry: "any",
  locationCity: "",
  function: "any",
  yearsExperience: "any",
  jobType: "any",
  workMode: "any",
  workAuthorization: "any",
  industry: "any",
  search: "",
};

export function countActiveFilters(filters: Filters): number {
  return (Object.keys(NO_FILTERS) as (keyof Filters)[]).filter(
    (key) => filters[key].trim() !== NO_FILTERS[key]
  ).length;
}
