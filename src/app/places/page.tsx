import type { Metadata } from "next";
import { Suspense } from "react";
import { app, tabs } from "@/content/text";
import {
  getAreas,
  getCategories,
  getEvents,
  getPlaces,
  getTags,
} from "@/data";
import { PlacesFromLink, PlacesView } from "./PlacesView";

export const metadata: Metadata = {
  title: `${tabs.places} | ${app.name}`,
};

export default async function PlacesPage() {
  const [places, events, areas, categories, tags] = await Promise.all([
    getPlaces(),
    getEvents(),
    getAreas(),
    getCategories(),
    getTags(),
  ]);
  const data = { places, events, areas, categories, tags };

  return (
    // The full list shows at once, and the link's filters follow a moment later
    <Suspense fallback={<PlacesView {...data} loading />}>
      <PlacesFromLink {...data} />
    </Suspense>
  );
}
