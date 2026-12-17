"use client";

import Image from "next/image";
import { useState } from "react";
import { placeText } from "@/content/text";
import type { CategoryId, Place } from "@/data";

// Until we have real photos: one of the design's two pictures, or a block of colour
const SAMPLES: Record<CategoryId, { photo: string } | { block: string }> = {
  outdoors: { photo: "/sample-beach.jpg" },
  party: { photo: "/sample-crowd.jpg" },
  events: { photo: "/sample-crowd.jpg" },
  food: { block: "bg-gold" },
  dessert: { block: "bg-gold" },
  workshops: { block: "bg-gold" },
};

export function PlacePicture({
  place,
}: {
  place: Pick<Place, "name" | "category" | "photo">;
}) {
  const [broken, setBroken] = useState(false);
  const sample = SAMPLES[place.category];
  const photo = place.photo ?? ("photo" in sample ? sample.photo : undefined);

  // Also when a photo cannot load, so nobody sees a broken picture
  if (!photo || broken) {
    return (
      <div
        role="img"
        aria-label={placeText.samplePicture}
        className={`flex h-picture items-center justify-center font-poster text-picture text-paper uppercase text-shadow-picture ${"block" in sample ? sample.block : "bg-gold"}`}
      >
        {placeText.pictureWords[place.category]}
      </div>
    );
  }

  return (
    <div className="relative h-picture">
      <Image
        src={photo}
        alt={place.photo ? place.name : placeText.samplePicture}
        fill
        onError={() => setBroken(true)}
        sizes="(min-width: 480px) 428px, 90vw"
        className="object-cover contrast-105 sepia-30"
      />
    </div>
  );
}
