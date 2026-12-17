import type { Metadata } from "next";
import { app, tabs } from "@/content/text";
import { getAreas, getEvents } from "@/data";
import { EventsView } from "./EventsView";

export const metadata: Metadata = {
  title: `${tabs.events} | ${app.name}`,
};

export default async function EventsPage() {
  const [events, areas] = await Promise.all([getEvents(), getAreas()]);

  return <EventsView events={events} areas={areas} />;
}
