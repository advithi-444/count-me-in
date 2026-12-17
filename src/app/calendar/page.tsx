import { tabs } from "@/content/text";
import { getEvents, getHolidays, getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { DayPostcard } from "./DayPostcard";
import { WallCalendar } from "./WallCalendar";

export const metadata = pageInfo(tabs.calendar);

export default async function CalendarPage() {
  const [places, events, holidays] = await Promise.all([
    getPlaces(),
    getEvents(),
    getHolidays(),
  ]);

  return (
    <>
      {/* For screen readers: the design shows no heading here */}
      <h1 className="sr-only">{tabs.calendar}</h1>
      <WallCalendar events={events} holidays={holidays} />
      {/* Only what the postcard needs is sent to the phone */}
      <DayPostcard places={places.map(({ id, name }) => ({ id, name }))} />
    </>
  );
}
