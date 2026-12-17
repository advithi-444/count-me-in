import { placeText } from "@/content/text";
import type { Place } from "@/data";

// A guess until we have real prices, as in the design
export function priceSign(place: Place) {
  return place.tags.includes("under-200") ? placeText.cheap : placeText.notCheap;
}

// The design's guess until we have real opening hours:
// 10 am to 10 pm, or until 2 am for "open late" places
export function isOpenAt(place: Place, hour: number) {
  if (hour >= 10 && hour < 22) return true;
  return place.tags.includes("open-late") && (hour >= 22 || hour < 2);
}
