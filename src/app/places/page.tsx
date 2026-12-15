import type { Metadata } from "next";
import { app, tabs } from "@/content/text";

export const metadata: Metadata = {
  title: `${tabs.places} | ${app.name}`,
};

// Temporary page, so the tab has somewhere to go. The real screen comes later.
export default function PlacesPage() {
  return <h1 className="font-poster text-title uppercase">{tabs.places}</h1>;
}
