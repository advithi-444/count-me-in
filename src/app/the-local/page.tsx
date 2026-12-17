import type { Metadata } from "next";
import { app, headings } from "@/content/text";
import { getPlaces } from "@/data";
import { SavedView } from "./SavedView";

export const metadata: Metadata = {
  title: `${headings.saved.title} | ${app.name}`,
};

export default async function TheLocalPage() {
  const places = await getPlaces();

  // Only what the screen needs is sent to the phone
  return (
    <SavedView places={places.map(({ id, city, name }) => ({ id, city, name }))} />
  );
}
