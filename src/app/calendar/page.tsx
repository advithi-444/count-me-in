import { tabs } from "@/content/text";
import { getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { DayPostcard } from "./DayPostcard";

export const metadata = pageInfo(tabs.calendar);

// The calendar itself comes above the postcard later (6.3)
export default async function CalendarPage() {
  const places = await getPlaces();

  // Only what the postcard needs is sent to the phone
  return <DayPostcard places={places.map(({ id, name }) => ({ id, name }))} />;
}
