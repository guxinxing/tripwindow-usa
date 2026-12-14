// 20 Major US Tourist Cities — Modular Regional Re-Export
// Each city features 10–14 top TripAdvisor attractions with official booking windows, hours, prices & insider tips.

import { CITY_NYC } from "./citiesNyc.js";
import { CITY_DC } from "./citiesDc.js";
import { CITIES_BOSTON_PHILLY } from "./citiesBostonPhilly.js";
import { CITIES_MIDWEST } from "./citiesMidwest.js";
import { CITIES_WEST } from "./citiesWest.js";
import { CITIES_SOUTHWEST_ISLANDS } from "./citiesSouthwestIslands.js";
import { CITIES_SOUTH } from "./citiesSouth.js";

export const CITIES = [
  CITY_NYC,
  CITY_DC,
  ...CITIES_BOSTON_PHILLY,
  ...CITIES_MIDWEST,
  ...CITIES_WEST,
  ...CITIES_SOUTHWEST_ISLANDS,
  ...CITIES_SOUTH
];
