import type { City } from "@/content/text";
import { areas } from "./sample/areas";
import { busRoutes } from "./sample/busRoutes";
import { categories, tags } from "./sample/categories";
import { emergencyContacts } from "./sample/emergencyContacts";
import { events } from "./sample/events";
import { holidays } from "./sample/holidays";
import { places } from "./sample/places";

/*
  THE ONLY DOOR TO THE DATA
  Pages ask for data here and never open the sample files themselves.
  When the real data is ready, change the insides of these functions.
  They are "async" because real data takes a moment to arrive.

  Leave out the city to get both cities.
*/

export type * from "./types";

function inCity<T extends { city: City }>(list: T[], city?: City) {
  return city ? list.filter((item) => item.city === city) : list;
}

export async function getAreas(city?: City) {
  return inCity(areas, city);
}

// One area, or undefined if there is no such area
export async function getArea(id: string) {
  return areas.find((area) => area.id === id);
}

export async function getPlaces(city?: City) {
  return inCity(places, city);
}

// One place, or undefined if there is no such place
export async function getPlace(id: string) {
  return places.find((place) => place.id === id);
}

export async function getEvents(city?: City) {
  return inCity(events, city);
}

// One event, or undefined if there is no such event
export async function getEvent(id: string) {
  return events.find((event) => event.id === id);
}

export async function getBusRoutes(city?: City) {
  return inCity(busRoutes, city);
}

export async function getHolidays() {
  return holidays;
}

export async function getEmergencyContacts() {
  return emergencyContacts;
}

export async function getCategories() {
  return categories;
}

export async function getTags() {
  return tags;
}
