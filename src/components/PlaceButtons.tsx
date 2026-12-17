"use client";

import { AddToDayButton } from "@/components/AddToDayButton";
import { buttonStyle } from "@/components/Button";
import { HeartButton } from "@/components/HeartButton";
import { buttons } from "@/content/text";
import type { Place } from "@/data";
import { googleMapsLink } from "@/lib/links";
import { isStay } from "@/lib/places";
import { toggleSaved, useStored } from "@/lib/storage";

// Add to my day, Open in Maps and Save. Used on place cards and place pages.
// Hotels and lodges have no Add to my day.
export function PlaceButtons({
  place,
}: {
  place: Pick<Place, "id" | "name" | "city" | "category">;
}) {
  const { saved } = useStored();

  return (
    <div className="grid grid-cols-2 gap-row">
      {!isStay(place) && (
        <AddToDayButton place={place} className="col-span-full" />
      )}
      <a
        href={googleMapsLink(place.name, place.city)}
        target="_blank"
        rel="noopener"
        aria-label={`${buttons.openInMaps}: ${place.name}`}
        className={buttonStyle({ size: "small" })}
      >
        {buttons.openInMaps}
      </a>
      <HeartButton
        name={place.name}
        saved={saved.includes(place.id)}
        onToggle={() => toggleSaved(place.id)}
      />
    </div>
  );
}
