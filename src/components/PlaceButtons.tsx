"use client";

import { AddToDayButton } from "@/components/AddToDayButton";
import { BeenHereButton } from "@/components/BeenHereButton";
import { buttonStyle } from "@/components/Button";
import { HeartButton } from "@/components/HeartButton";
import { buttons, type City } from "@/content/text";
import { googleMapsLink } from "@/lib/links";
import { toggleSaved, useStored } from "@/lib/storage";

// Add to my day, Open in Maps, Save and I've been here. Used on place cards and place pages.
export function PlaceButtons({
  place,
  cityPlaces,
}: {
  place: { id: string; name: string; city: City };
  cityPlaces: string[]; // the ids of all places in this city
}) {
  const { saved } = useStored();

  return (
    <div className="grid grid-cols-2 gap-row">
      <AddToDayButton place={place} className="col-span-full" />
      <a
        href={googleMapsLink(place.name, place.city)}
        target="_blank"
        rel="noopener"
        aria-label={`${buttons.openInMaps}: ${place.name}`}
        className={buttonStyle({ size: "small", raised: true })}
      >
        {buttons.openInMaps}
      </a>
      <HeartButton
        name={place.name}
        saved={saved.includes(place.id)}
        onToggle={() => toggleSaved(place.id)}
      />
      <BeenHereButton
        place={place}
        cityPlaces={cityPlaces}
        className="col-span-full"
      />
    </div>
  );
}
