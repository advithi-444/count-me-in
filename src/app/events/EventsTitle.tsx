"use client";

import { cities, headings } from "@/content/text";
import { useCity } from "@/lib/storage";

export function EventsTitle() {
  const { city } = useCity();

  return (
    <h1 className="font-poster text-title uppercase">
      {headings.events.title(cities[city])}
    </h1>
  );
}
