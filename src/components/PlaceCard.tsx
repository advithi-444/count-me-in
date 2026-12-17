"use client";

import { AddToDayButton } from "@/components/AddToDayButton";
import { buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { HeartButton } from "@/components/HeartButton";
import { PlacePicture } from "@/components/PlacePicture";
import { buttons, mapText, placeText } from "@/content/text";
import type { Area, Category, Place, Tag } from "@/data";
import { googleMapsLink } from "@/lib/links";
import { toggleSaved, useStored } from "@/lib/storage";

// The design's rule for the small line at the bottom. The words are samples for now.
function label({ category, tags }: Place) {
  if (category === "outdoors") return placeText.labels.outdoors;
  return tags.includes("open-late")
    ? placeText.labels.late
    : placeText.labels.other;
}

// One place. Put these inside a list, because each card is a list item.
export function PlaceCard({
  place,
  area,
  categories,
  tags,
}: {
  place: Place;
  area?: Area;
  categories: Category[];
  tags: Tag[];
}) {
  const { saved } = useStored();
  const minutes = area?.minutesFromCampus ?? place.minutesFromCampus;
  const details = [
    area?.name,
    categories.find(({ id }) => id === place.category)?.name,
    // A guess until we have real prices, as in the design
    place.tags.includes("under-200") ? placeText.cheap : placeText.notCheap,
    place.tags
      .map((id) => tags.find((tag) => tag.id === id)?.name)
      .join(", "),
  ];
  const smallLine = [
    minutes && mapText.fromCampus(minutes),
    label(place),
    placeText.notVerified,
  ];

  return (
    <li className="relative tape odd:-rotate-[0.8deg] even:rotate-[0.7deg]">
      <Card className="px-2.5 pt-2.5 pb-stack">
        <PlacePicture place={place} />
        <h3 className="mt-3 mb-0.5 font-poster text-heading tracking-poster uppercase">
          {place.name}
        </h3>
        <p>{details.filter(Boolean).join(" · ")}</p>
        <p className="mt-1.5 mb-2.5 font-hand text-note text-rust">
          {place.note}
        </p>
        <div className="grid grid-cols-2 gap-row">
          <AddToDayButton place={place} className="col-span-full" />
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
        <p className="mt-2.5 font-typewriter text-typed">
          {smallLine.filter(Boolean).join(" · ")}
        </p>
      </Card>
    </li>
  );
}
