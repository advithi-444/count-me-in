import { placeText } from "@/content/text";
import type { Place } from "@/data";

// A guess until we have real prices, as in the design
export function priceSign(place: Place) {
  return place.tags.includes("under-200") ? placeText.cheap : placeText.notCheap;
}
