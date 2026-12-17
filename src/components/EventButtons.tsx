"use client";

import { buttonStyle } from "@/components/Button";
import { buttons, eventText, type City } from "@/content/text";
import { googleCalendarLink, googleMapsLink } from "@/lib/links";
import { useToday } from "@/lib/today";

// Add to calendar and Open in Maps, for an event's own page.
// When the event is over, a note takes the place of the calendar button.
export function EventButtons({
  event,
  areaName,
}: {
  event: { name: string; date: string; city: City };
  areaName: string;
}) {
  const today = useToday();
  const over = today !== null && event.date < today;

  return (
    <div className="flex flex-col gap-row">
      {over ? (
        <p className="font-hand text-hand text-rust">{eventText.over}</p>
      ) : (
        <a
          href={googleCalendarLink(`${event.name} · ${areaName}`, event.date)}
          target="_blank"
          rel="noopener"
          className={buttonStyle({ colour: "gold" })}
        >
          {buttons.addToCalendar}
        </a>
      )}
      {/* Events only know their area for now, so the map opens at the area */}
      <a
        href={googleMapsLink(areaName, event.city)}
        target="_blank"
        rel="noopener"
        aria-label={`${buttons.openInMaps}: ${areaName}`}
        className={buttonStyle({ raised: true })}
      >
        {buttons.openInMaps}
      </a>
    </div>
  );
}
