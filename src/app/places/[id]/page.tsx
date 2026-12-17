import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { BackButton } from "@/components/BackButton";
import { Card } from "@/components/Card";
import { PlaceButtons } from "@/components/PlaceButtons";
import { PlacePicture } from "@/components/PlacePicture";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import { app, mapText, placeText } from "@/content/text";
import {
  getArea,
  getCategories,
  getPlace,
  getPlaces,
  getTags,
} from "@/data";
import { priceSign } from "@/lib/places";

// One page for every place in the data
export async function generateStaticParams() {
  return (await getPlaces()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/places/[id]">): Promise<Metadata> {
  const place = await getPlace((await params).id);
  return { title: place ? `${place.name} | ${app.name}` : app.name };
}

// Not in the design. It uses the place card's look until our teammate approves it.
export default function PlacePage({ params }: PageProps<"/places/[id]">) {
  return (
    <>
      <BackButton />
      {/* The page opens at once, and the place's details follow a moment later */}
      <Suspense>
        <PlaceDetails params={params} />
      </Suspense>
    </>
  );
}

async function PlaceDetails({
  params,
}: Pick<PageProps<"/places/[id]">, "params">) {
  const place = await getPlace((await params).id);
  if (!place) notFound();

  const [area, categories, tags] = await Promise.all([
    place.areaId ? getArea(place.areaId) : undefined,
    getCategories(),
    getTags(),
  ]);
  const minutes = area?.minutesFromCampus ?? place.minutesFromCampus;
  const price = priceSign(place);
  const tagNames = place.tags.map(
    (id) => tags.find((tag) => tag.id === id)?.name,
  );

  return (
    <>
      <ShowCity city={place.city} />
      <SectionHeading main title={place.name} />
      <p className="mb-6.5 font-hand text-hand-big text-rust">{place.note}</p>
      <div className="relative tape -rotate-[0.8deg]">
        <Card className="px-2.5 pt-2.5 pb-stack">
          <PlacePicture place={place} />
          <dl className="mt-stack grid grid-cols-[auto_1fr] gap-x-stack gap-y-1.5">
            <Detail name={placeText.details.category}>
              {categories.find(({ id }) => id === place.category)?.name}
            </Detail>
            {area && (
              <Detail name={placeText.details.area}>
                {/* Taller than it looks, so it is easy to tap */}
                <Link
                  href={`/areas/${area.id}`}
                  className="-my-2.5 inline-flex min-h-tap items-center underline underline-offset-3"
                >
                  {area.name}
                </Link>
              </Detail>
            )}
            {minutes && (
              <Detail name={placeText.details.distance}>
                {mapText.fromCampus(minutes)}
              </Detail>
            )}
            {price && <Detail name={placeText.details.price}>{price}</Detail>}
            {tagNames.length > 0 && (
              <Detail name={placeText.details.tags}>
                {tagNames.join(", ")}
              </Detail>
            )}
            <Detail name={placeText.details.hours}>
              {place.hours ?? placeText.hoursComing}
            </Detail>
          </dl>
          {place.description && <p className="mt-stack">{place.description}</p>}
          <div className="mt-stack">
            <PlaceButtons place={place} />
          </div>
          <p className="mt-2.5 font-typewriter text-typed">
            {placeText.notVerified}
          </p>
        </Card>
      </div>
    </>
  );
}

// One line of facts, such as "Area  Kadri"
function Detail({ name, children }: { name: string; children: ReactNode }) {
  return (
    <>
      <dt className="font-bold">{name}</dt>
      <dd>{children}</dd>
    </>
  );
}
