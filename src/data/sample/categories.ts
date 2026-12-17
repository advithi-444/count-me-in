import type { Category, Tag } from "../types";

// Copied from design-reference/Count_Me_In_calendar_v37.html.
// Hotels and lodges are not in the design.
export const categories: Category[] = [
  { id: "food", name: "Food" },
  { id: "dessert", name: "Dessert" },
  { id: "outdoors", name: "Outdoors" },
  { id: "party", name: "Party" },
  { id: "events", name: "Events" },
  { id: "workshops", name: "Workshops" },
  { id: "hotels", name: "Hotels and lodges" },
];

// The small facts about a place, also used as filters
export const tags: Tag[] = [
  { id: "open-late", name: "open late" },
  { id: "under-200", name: "under ₹200" },
  { id: "veg-friendly", name: "veg friendly" },
  { id: "good-for-groups", name: "good for groups" },
  { id: "near-campus", name: "near campus" },
  { id: "wifi-and-study", name: "wifi and study" },
];
