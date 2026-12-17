import { placeText } from "@/content/text";
import type { Place } from "@/data";

// Hotels and lodges are kept apart from places to go out to. They have their own
// filter, and are left out of the day plan, Surprise me and the passport.
export function isStay(place: Pick<Place, "category">) {
  return place.category === "hotels";
}

// A guess until we have real prices, as in the design. Stays have no guess.
export function priceSign(place: Place) {
  if (isStay(place)) return undefined;
  return place.tags.includes("under-200") ? placeText.cheap : placeText.notCheap;
}

// The design's guess until we have real opening hours:
// 10 am to 10 pm, or until 2 am for "open late" places
export function isOpenAt(place: Place, hour: number) {
  if (isStay(place)) return true;
  if (hour >= 10 && hour < 22) return true;
  return place.tags.includes("open-late") && (hour >= 22 || hour < 2);
}
