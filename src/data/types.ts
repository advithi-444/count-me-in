import type { City } from "@/content/text";

/*
  THE SHAPE OF EACH THING IN THE APP
  A "?" means it can be left out, because we do not have it yet.
  "isSample" marks made-up items that must be replaced before launch.
*/

export type CategoryId =
  | "food"
  | "dessert"
  | "outdoors"
  | "party"
  | "events"
  | "workshops";

export type Category = {
  id: CategoryId;
  name: string;
};

export type TagId =
  | "open-late"
  | "under-200"
  | "veg-friendly"
  | "good-for-groups"
  | "near-campus"
  | "wifi-and-study";

export type Tag = {
  id: TagId;
  name: string;
};

export type Area = {
  id: string;
  city: City;
  name: string;
  vibe: string; // one short line about the area
  minutesFromCampus: number;
  // Where the pin sits on the hand-drawn map, which is 340 wide and 480 tall
  pin: { x: number; y: number; label: "left" | "right" | "top" };
};

export type Place = {
  id: string;
  city: City;
  name: string;
  category: CategoryId;
  areaId: string | null; // null when the place is outside our areas
  minutesFromCampus?: number; // only for places with no area
  tags: TagId[];
  note: string; // the short handwritten line
  description?: string;
  photo?: string;
  hours?: string;
  isSample: boolean;
};

export type CityEvent = {
  id: string;
  city: City;
  name: string;
  type: "events" | "party" | "workshops";
  areaId: string;
  date: string; // year-month-day, such as 2026-12-18
  time?: string;
  description?: string;
  isSample: boolean;
};

export type BusRoute = {
  id: string;
  city: City;
  name: string;
  frequency: string;
  lastBus: string; // 24-hour time, such as 21:30
  isSample: boolean;
};

export type Holiday = {
  date: string; // year-month-day
  name: string;
  kind: "public" | "festival";
  icon: "tree" | "spark" | "kite" | "flag" | "trident" | "drop" | "cross";
};

export type EmergencyContact = {
  number: string;
  name: string;
};
