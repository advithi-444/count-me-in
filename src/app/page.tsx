import { FilmStrip } from "@/components/FilmStrip";
import { MapFrame } from "@/components/MapFrame";
import { PassportCard } from "@/components/PassportCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WeekendEvents } from "@/components/WeekendEvents";
import { headings, mapFrame } from "@/content/text";
import { getAreas, getEvents, getPlaces } from "@/data";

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
        <MapFrame>
          {/* Holds the map's space until tasks 3.3 and 3.4 */}
          <div className="grid aspect-[340/480] place-items-center bg-paper font-hand text-hand text-rust">
            {mapFrame.comingSoon}
          </div>
        </MapFrame>
      </section>
      <FilmStrip />
      <section className="mb-section">
        {/* Only what the card needs is sent to the phone */}
        <PassportCard places={places.map(({ id, city }) => ({ id, city }))} />
      </section>
      <WeekendEvents events={events} areas={areas} />
    </>
  );
}
