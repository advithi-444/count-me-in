import { tabs } from "@/content/text";
import { getAreas, getEvents, getHolidays, getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { DayPostcard } from "./DayPostcard";
import { WallCalendar } from "./WallCalendar";

export const metadata = pageInfo(tabs.calendar);

export default async function CalendarPage() {
  const [places, events, holidays, areas] = await Promise.all([
    getPlaces(),
    getEvents(),
    getHolidays(),
    getAreas(),
  ]);

  return (
    <>
      {/* For screen readers: the design shows no heading here */}
      <h1 className="sr-only">{tabs.calendar}</h1>
      <WallCalendar
        events={events}
        holidays={holidays}
        areas={areas.map(({ id, name }) => ({ id, name }))}
      />
      {/* Only what the postcard needs is sent to the phone */}
      <DayPostcard places={places.map(({ id, name }) => ({ id, name }))} />
    </>
  );
}
