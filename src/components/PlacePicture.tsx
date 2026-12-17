import Image from "next/image";
import { placeText } from "@/content/text";
import type { CategoryId, Place } from "@/data";

// Until we have real photos: one of the design's two pictures, or a block of colour
const SAMPLES: Record<CategoryId, { photo: string } | { block: string }> = {
  outdoors: { photo: "/sample-beach.jpg" },
  party: { photo: "/sample-crowd.jpg" },
  events: { photo: "/sample-crowd.jpg" },
  food: { block: "bg-gold" },
  dessert: { block: "bg-green" },
  workshops: { block: "bg-teal" },
  hotels: { block: "bg-rust" },
};

export function PlacePicture({
  place,
}: {
  place: Pick<Place, "name" | "category" | "photo">;
}) {
  const sample = SAMPLES[place.category];

  if (!place.photo && "block" in sample) {
    return (
      <div
        role="img"
        aria-label={placeText.samplePicture}
        className={`flex h-picture items-center justify-center font-poster text-picture text-paper uppercase text-shadow-picture ${sample.block}`}
      >
        {placeText.pictureWords[place.category]}
      </div>
    );
  }

  return (
    <div className="relative h-picture">
      <Image
        src={place.photo ?? ("photo" in sample ? sample.photo : "")}
        alt={place.photo ? place.name : placeText.samplePicture}
        fill
        sizes="(min-width: 480px) 428px, 90vw"
        className="object-cover contrast-105 sepia-30"
      />
    </div>
  );
}
