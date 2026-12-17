import Link from "@/components/Link";
import { buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { CategoryIcon } from "@/components/CategoryIcon";
import { buttons, dates, eventTypes, messages } from "@/content/text";
import type { CityEvent } from "@/data";
import { googleCalendarLink } from "@/lib/links";

// One event. Put these inside a list, because each card is a list item.
export function EventCard({
  event,
  areaName,
  heading: Heading = "h3",
}: {
  event: CityEvent;
  areaName: string;
  heading?: "h2" | "h3"; // h2 when the list has no heading of its own
}) {
  const [, month, day] = event.date.split("-").map(Number);

  return (
    <li className="odd:-rotate-[0.5deg] even:rotate-[0.5deg]">
      <Card className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-1.5 border-l-12 border-dotted border-rust outline-2 -outline-offset-8 outline-ink/30 outline-dashed">
        <p className="text-center font-poster text-date text-rust">
          {day}
          <span className="block font-sans text-tiny leading-[1.2] font-bold uppercase">
            {dates.shortMonths[month - 1]}
          </span>
        </p>
        <div>
          <Heading className="zoomed:text-ticket font-poster text-name tracking-title uppercase">
            {/* The space around the name can be tapped too */}
            <Link href={`/events/${event.id}`} className="-my-2.5 block py-2.5">
              <CategoryIcon type={event.type} />
              {event.name}
            </Link>
          </Heading>
          <p className="zoomed:wrap-anywhere">
            {eventTypes[event.type]} · {areaName} ·{" "}
            {event.time ?? messages.timeComing}
          </p>
        </div>
        <div className="col-span-full mt-1.5">
          <a
            href={googleCalendarLink(`${event.name} · ${areaName}`, event.date)}
            target="_blank"
            rel="noopener"
            aria-label={`${buttons.addToCalendar}: ${event.name}`}
            className={buttonStyle({ raised: true })}
          >
            {buttons.addToCalendar}
          </a>
        </div>
      </Card>
    </li>
  );
}
