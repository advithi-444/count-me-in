import Link from "@/components/Link";
import { Card } from "@/components/Card";
import { PlaceButtons } from "@/components/PlaceButtons";
import { PlaceMenu } from "@/components/PlaceMenu";
import { PlacePicture } from "@/components/PlacePicture";
import { mapText, placeText } from "@/content/text";
import type { Area, Category, Place, Tag } from "@/data";
import { priceSign } from "@/lib/places";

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
  cityPlaces,
  area,
  categories,
  tags,
}: {
  place: Place;
  cityPlaces: string[]; // the ids of all places in this city
  area?: Area;
  categories: Category[];
  tags: Tag[];
}) {
  const href = `/places/${place.id}`;
  const minutes = area?.minutesFromCampus ?? place.minutesFromCampus;
  const details = [
    area?.name,
    categories.find(({ id }) => id === place.category)?.name,
    priceSign(place),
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
        {/* The name below is the same link, so keyboards and screen readers skip this one */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <PlacePicture place={place} />
        </Link>
        <PlaceMenu place={place} />
        <h2 className="mt-3 mb-0.5 font-poster text-heading tracking-poster uppercase">
          {/* The space around the name can be tapped too */}
          <Link href={href} className="-my-2.5 block py-2.5">
            {place.name}
          </Link>
        </h2>
        <p>{details.filter(Boolean).join(" · ")}</p>
        <p className="mt-1.5 mb-2.5 font-hand text-note text-rust">
          {place.note}
        </p>
        <PlaceButtons place={place} cityPlaces={cityPlaces} />
        <p className="mt-2.5 font-typewriter text-typed">
          {smallLine.filter(Boolean).join(" · ")}
        </p>
      </Card>
    </li>
  );
}
