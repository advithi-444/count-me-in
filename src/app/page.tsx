import { FilmStrip } from "@/components/FilmStrip";
import { AreaMap } from "@/components/map/AreaMap";
import { PassportCard } from "@/components/PassportCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WeekendEvents } from "@/components/WeekendEvents";
import { headings } from "@/content/text";
import { getAreas, getEvents, getPlaces } from "@/data";
import { isStay } from "@/lib/places";

export default async function HomePage() {
  const [areas, places, events] = await Promise.all([
    getAreas(),
    getPlaces(),
    getEvents(),
  ]);

  return (
    <>
      {/* The map section is a little wider than the others, as in the design */}
      <section className="-mx-1.5 mb-section">
        <SectionHeading
          main
          title={headings.map.title}
          subtitle={headings.map.subtitle}
        />
        <AreaMap areas={areas} />
      </section>
      <FilmStrip />
      <section className="mb-section">
        {/* Only what the card needs is sent to the phone. Hotels get no stamps. */}
        <PassportCard
          places={places
            .filter((place) => !isStay(place))
            .map(({ id, city }) => ({ id, city }))}
        />
      </section>
      <WeekendEvents events={events} areas={areas} />
    </>
  );
}
