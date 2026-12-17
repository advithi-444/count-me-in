import type { Metadata } from "next";
import { Suspense } from "react";
import NotFound from "@/app/not-found";
import { buttonStyle } from "@/components/Button";
import { CategoryTiles, tilesFor } from "@/components/CategoryTiles";
import Link from "@/components/Link";
import { Loading } from "@/components/Loading";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import { areaText, buttons, headings } from "@/content/text";
import { getArea, getAreas, getCategories, getPlaces } from "@/data";
import { googleMapsLink } from "@/lib/links";
import { notFoundInfo, pageInfo } from "@/lib/pageInfo";

// One page for every area in the data
export async function generateStaticParams() {
  return (await getAreas()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/areas/[id]">): Promise<Metadata> {
  const area = await getArea((await params).id);
  return area ? pageInfo(area.name, area.vibe) : notFoundInfo();
}

// The page behind "See what's here" on the Home map
export default function AreaPage({ params }: PageProps<"/areas/[id]">) {
  return (
    // The page opens at once, and the area's details follow a moment later
    <Suspense
      fallback={
        <>
          <BackToMap />
          <Loading />
        </>
      }
    >
      <AreaDetails params={params} />
    </Suspense>
  );
}

function BackToMap() {
  return (
    <Link href="/" className={`${buttonStyle({ size: "back" })} mb-stack`}>
      ← {buttons.backToMap}
    </Link>
  );
}

async function AreaDetails({
  params,
}: Pick<PageProps<"/areas/[id]">, "params">) {
  const area = await getArea((await params).id);
  // Not Next's own notFound(): inside a Suspense, it logs a hidden error when someone leaves
  if (!area) return <NotFound />;

  const [places, categories] = await Promise.all([
    getPlaces(area.city),
    getCategories(),
  ]);
  const tiles = tilesFor(
    places.filter((place) => place.areaId === area.id),
    categories,
  );
  const heading = tiles.length > 0 ? headings.area : headings.areaEmpty;

  return (
    <>
      <BackToMap />
      <ShowCity city={area.city} />
      <section className="mb-section">
        <SectionHeading main title={area.name} />
        <p className="mb-3 font-hand text-hand-big">{area.vibe}</p>
        <a
          href={googleMapsLink(area.name, area.city)}
          target="_blank"
          rel="noopener"
          className={buttonStyle({ raised: true })}
        >
          {buttons.openInMaps}
        </a>
      </section>
      <section className="mb-section">
        <SectionHeading
          title={heading.title}
          subtitle={heading.subtitle(area.name)}
        />
        {tiles.length > 0 && <CategoryTiles areaId={area.id} tiles={tiles} />}
      </section>
      <Link href="/suggest" className={buttonStyle({ full: true })}>
        {areaText.suggest(area.name)}
      </Link>
    </>
  );
}
