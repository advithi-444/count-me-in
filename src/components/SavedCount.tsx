"use client";

import { savedText } from "@/content/text";
import type { Place } from "@/data";
import { useStored } from "@/lib/storage";

// The small red number on the heart: how many places are saved in this city
export function SavedCount({
  places,
}: {
  places: Pick<Place, "id" | "city">[];
}) {
  const { city, saved } = useStored();
  const count = places.filter(
    (place) => place.city === city && saved.includes(place.id),
  ).length;

  if (count === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 h-5 min-w-5 rounded-full bg-rust text-center text-mini leading-5 text-paper">
      {count}
      <span className="sr-only"> {savedText.saved}</span>
    </span>
  );
}
