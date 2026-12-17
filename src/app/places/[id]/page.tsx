import type { Metadata } from "next";
import { Suspense } from "react";
import NotFound from "@/app/not-found";
import { AreaLink } from "@/components/AreaLink";
import { BackButton } from "@/components/BackButton";
import { Card } from "@/components/Card";
import { Detail, DetailList } from "@/components/Detail";
import { Loading } from "@/components/Loading";
import { PlaceButtons } from "@/components/PlaceButtons";
import { PlacePicture } from "@/components/PlacePicture";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import { mapText, placeText } from "@/content/text";
import {
  getArea,
  getCategories,
  getPlace,
  getPlaces,
  getTags,
} from "@/data";
import { notFoundInfo, pageInfo } from "@/lib/pageInfo";
import { priceSign } from "@/lib/places";

// One page for every place in the data
export async function generateStaticParams() {
  return (await getPlaces()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/places/[id]">): Promise<Metadata> {
  const place = await getPlace((await params).id);
  return place ? pageInfo(place.name, place.note) : notFoundInfo();
}

// Not in the design. It uses the place card's look until our teammate approves it.
export default function PlacePage({ params }: PageProps<"/places/[id]">) {
  return (
    // The page opens at once, and the place's details follow a moment later
    <Suspense
      fallback={
        <>
          <BackButton fallback="/places" />
          <Loading />
        </>
      }
    >
      <PlaceDetails params={params} />
    </Suspense>
  );
}

async function PlaceDetails({
  params,
}: Pick<PageProps<"/places/[id]">, "params">) {
  const place = await getPlace((await params).id);
  // Not Next's own notFound(): inside a Suspense, it logs a hidden error when someone leaves
  if (!place) return <NotFound />;

  const [area, categories, tags, places] = await Promise.all([
    place.areaId ? getArea(place.areaId) : undefined,
    getCategories(),
    getTags(),
    getPlaces(),
  ]);
  const minutes = area?.minutesFromCampus ?? place.minutesFromCampus;
  const tagNames = place.tags.map(
    (id) => tags.find((tag) => tag.id === id)?.name,
  );

  return (
    <>
      <BackButton fallback="/places" />
      <ShowCity city={place.city} />
      <SectionHeading main title={place.name} />
      <p className="mb-6.5 font-hand text-hand-big text-rust">{place.note}</p>
      <div className="relative tape -rotate-[0.8deg]">
        <Card className="px-2.5 pt-2.5 pb-stack">
          <PlacePicture place={place} />
          <DetailList>
            <Detail name={placeText.details.category}>
              {categories.find(({ id }) => id === place.category)?.name}
            </Detail>
            {area && (
              <Detail name={placeText.details.area}>
                <AreaLink area={area} />
              </Detail>
            )}
            {minutes && (
              <Detail name={placeText.details.distance}>
                {mapText.fromCampus(minutes)}
              </Detail>
            )}
            <Detail name={placeText.details.price}>{priceSign(place)}</Detail>
            {tagNames.length > 0 && (
              <Detail name={placeText.details.tags}>
                {tagNames.join(", ")}
              </Detail>
            )}
            <Detail name={placeText.details.hours}>
              {place.hours ?? placeText.hoursComing}
            </Detail>
          </DetailList>
          {place.description && <p className="mt-stack">{place.description}</p>}
          <div className="mt-stack">
            <PlaceButtons
              place={place}
              cityPlaces={places
                .filter(({ city }) => city === place.city)
                .map(({ id }) => id)}
            />
          </div>
          <p className="mt-2.5 font-typewriter text-typed">
            {placeText.notVerified}
          </p>
        </Card>
      </div>
    </>
  );
}
