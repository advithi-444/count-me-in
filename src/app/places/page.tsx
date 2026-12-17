import type { Metadata } from "next";
import { Suspense } from "react";
import { app, tabs } from "@/content/text";
import { getAreas, getCategories, getPlaces, getTags } from "@/data";
import { PlacesFromLink, PlacesView } from "./PlacesView";

export const metadata: Metadata = {
  title: `${tabs.places} | ${app.name}`,
};

export default async function PlacesPage() {
  const [places, areas, categories, tags] = await Promise.all([
    getPlaces(),
    getAreas(),
    getCategories(),
    getTags(),
  ]);
  const data = { places, areas, categories, tags };

  return (
    // The full list shows at once, and the link's filters follow a moment later
    <Suspense fallback={<PlacesView {...data} />}>
      <PlacesFromLink {...data} />
    </Suspense>
  );
}
