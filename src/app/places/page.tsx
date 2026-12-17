import { Suspense } from "react";
import { headings, tabs } from "@/content/text";
import {
  getAreas,
  getCategories,
  getEvents,
  getPlaces,
  getTags,
} from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { PlacesFromLink, PlacesView } from "./PlacesView";

export const metadata = pageInfo(tabs.places, headings.places.subtitle);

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
