"use client";

import { CountBadge } from "@/components/CountBadge";
import { savedText } from "@/content/text";
import type { Place } from "@/data";
import { useStored } from "@/lib/storage";

// The number on the heart: how many places are saved in this city
export function SavedCount({
  places,
}: {
  places: Pick<Place, "id" | "city">[];
}) {
  const { city, saved } = useStored();
  const count = places.filter(
    (place) => place.city === city && saved.includes(place.id),
  ).length;

  return (
    <CountBadge
      count={count}
      meaning={savedText.saved}
      className="-top-1 -right-1"
    />
  );
}
