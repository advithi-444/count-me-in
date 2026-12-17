"use client";

import Link from "@/components/Link";
import { useState } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { CategoryDrawing } from "@/components/CategoryIcon";
import { Chip, ChipRow } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { FilterBar } from "@/components/FilterBar";
import { SectionHeading } from "@/components/SectionHeading";
import {
  buttons,
  cities,
  eventText,
  eventTypes,
  headings,
  messages,
  placeText,
} from "@/content/text";
import type { Area, CityEvent } from "@/data";
import { useCity } from "@/lib/storage";
import { useToday, weekendFrom } from "@/lib/today";

type Filters = {
  type?: CityEvent["type"];
  area?: string;
  weekend?: boolean;
};

export function EventsView({
  events,
  areas,
}: {
  events: CityEvent[];
  areas: Area[];
}) {
  const { city } = useCity();
  const today = useToday();

  // Changing city switches the filters off
  const [chosen, setChosen] = useState<{ city: string; filters: Filters }>({
    city,
    filters: {},
  });
  if (chosen.city !== city) setChosen({ city, filters: {} });
  const { type, area, weekend } = chosen.filters;
  const change = (filters: Filters) =>
    setChosen({ city, filters: { ...chosen.filters, ...filters } });
  const clear = () => setChosen({ city, filters: {} });

  // Events that are not over yet, soonest first. Empty until the phone knows the date.
  const coming = events
    .filter((event) => event.city === city && today && event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const weekendDays = today ? weekendFrom(today) : [];
  const shown = coming.filter(
    (event) =>
      (!type || event.type === type) &&
      (!area || event.areaId === area) &&
      (!weekend || weekendDays.includes(event.date)),
  );

  // Only the types and areas that have an event coming up
  const types = (Object.keys(eventTypes) as CityEvent["type"][]).filter((id) =>
    coming.some((event) => event.type === id),
  );
  const areaName = (id: string) =>
    areas.find((item) => item.id === id)?.name ?? "";
  const areaIds = [...new Set(coming.map((event) => event.areaId))];

  const switchedOn = [
    type && eventTypes[type],
    area && areaName(area),
    weekend && headings.weekend.title,
  ].filter((name) => typeof name === "string");

  return (
    <>
      {switchedOn.length > 0 && (
        <FilterBar filters={switchedOn} onClear={clear} />
      )}
      <SectionHeading
        main
        title={headings.events.title(cities[city])}
        subtitle={headings.events.subtitle}
      />
      {coming.length > 0 && (
        <div className="mb-4.5 flex flex-col gap-4.5">
          <ChipRow label={eventText.typeRow}>
            <Chip chosen={!type} onClick={() => change({ type: undefined })}>
              {eventText.all}
            </Chip>
            {types.map((id) => (
              <Chip
                key={id}
                chosen={id === type}
                onClick={() => change({ type: id })}
              >
                <CategoryDrawing type={id} className="mr-0.75 size-4.5" />
                {eventTypes[id]}
              </Chip>
            ))}
            <Chip
              chosen={!!weekend}
              onClick={() => change({ weekend: !weekend })}
            >
              {headings.weekend.title}
            </Chip>
          </ChipRow>
          <ChipRow label={placeText.areaRow}>
            <Chip chosen={!area} onClick={() => change({ area: undefined })}>
              {placeText.allAreas}
            </Chip>
            {areaIds.map((id) => (
              <Chip
                key={id}
                chosen={id === area}
                onClick={() => change({ area: id })}
              >
                {areaName(id)}
              </Chip>
            ))}
          </ChipRow>
        </div>
      )}
      {/* Screen readers read the new number out loud */}
      <p role="status" className="sr-only">
        {switchedOn.length > 0 && placeText.eventCount(shown.length)}
      </p>
      {today && shown.length === 0 && (
        <EmptyState message={messages.noMatches}>
          {switchedOn.length > 0 && (
            <Button colour="gold" raised onClick={clear}>
              {buttons.clearFilters}
            </Button>
          )}
          <Link href="/suggest" className={buttonStyle({ raised: true })}>
            {buttons.suggestOne}
          </Link>
        </EmptyState>
      )}
      <ul className="flex flex-col gap-stack">
        {shown.map((event) => (
          <EventCard
            key={event.id}
            heading="h2"
            event={event}
            areaName={areaName(event.areaId)}
          />
        ))}
      </ul>
    </>
  );
}
