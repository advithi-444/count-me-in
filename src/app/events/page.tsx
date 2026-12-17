import { headings, tabs } from "@/content/text";
import { getAreas, getEvents } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { EventsView } from "./EventsView";

export const metadata = pageInfo(tabs.events, headings.events.subtitle);

export default async function EventsPage() {
  const [events, areas] = await Promise.all([getEvents(), getAreas()]);

  return <EventsView events={events} areas={areas} />;
}
