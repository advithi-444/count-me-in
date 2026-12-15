"use client";

import { EventCard } from "@/components/EventCard";
import { SectionHeading } from "@/components/SectionHeading";
import { headings } from "@/content/text";
import type { Area, CityEvent } from "@/data";
import { useCity } from "@/lib/storage";
import { useToday, weekendFrom } from "@/lib/today";

// Events on the coming Saturday and Sunday. It hides when there are none, as in the design.
export function WeekendEvents({
  events,
  areas,
}: {
  events: CityEvent[];
  areas: Area[];
}) {
  const { city } = useCity();
  const today = useToday();
  const weekend = today ? weekendFrom(today) : [];
  const shown = events.filter(
    (event) => event.city === city && weekend.includes(event.date),
  );

  if (shown.length === 0) return null;

  return (
    <section className="mb-section">
      <SectionHeading title={headings.weekend.title} />
      <ul className="flex flex-col gap-stack">
        {shown.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            areaName={areas.find((a) => a.id === event.areaId)?.name ?? ""}
          />
        ))}
      </ul>
    </section>
  );
}
