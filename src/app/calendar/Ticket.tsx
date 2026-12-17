"use client";

import Link from "@/components/Link";
import { useId, type ReactNode } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { Badge, CategoryIcon } from "@/components/CategoryIcon";
import { Popup } from "@/components/Popup";
import { WindowBar } from "@/components/WindowBar";
import {
  buttons,
  calendarText,
  dates,
  eventText,
  eventTypes,
} from "@/content/text";
import type { Area, CityEvent, Holiday } from "@/data";
import { daysBetween, type LongWeekend } from "@/lib/calendar";
import { shortDate } from "@/lib/dates";
import { googleCalendarLink } from "@/lib/links";
import { HolidayDrawing } from "./HolidayDrawing";

export type TicketDay = {
  date: string;
  events: CityEvent[];
  holiday?: Holiday;
  long?: LongWeekend;
};

// Opens when someone taps a marked day on the calendar
export function Ticket({
  day,
  today,
  areas,
  onClose,
}: {
  day?: TicketDay; // nothing while it is closed
  today: string;
  areas: Pick<Area, "id" | "name">[];
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <Popup
      open={!!day}
      onClose={onClose}
      titleId={titleId}
      className="overflow-hidden ticket-notches"
    >
      {day && (
        <div className="grid grid-cols-[auto_1fr] pb-[env(safe-area-inset-bottom,0px)]">
          <div className="col-span-full border-t-3 border-ink">
            <WindowBar title={calendarText.window} onClose={onClose} />
          </div>
          {/* The title on the right says the same */}
          <p
            aria-hidden="true"
            className="flex w-stub flex-col items-center justify-center border-r-3 border-dashed border-ink bg-rust py-4 text-paper"
          >
            <b className="font-poster text-stub font-normal">
              {Number(day.date.slice(8))}
            </b>
            <span className="text-postcard leading-[1.2] font-bold tracking-[0.2em] uppercase">
              {dates.shortMonths[Number(day.date.slice(5, 7)) - 1]}
            </span>
          </p>
          <div className="max-h-[70dvh] overflow-y-auto overscroll-contain py-4.5 pr-4 pl-4.5">
            <h2
              id={titleId}
              className="mb-0.5 font-poster text-heading tracking-poster uppercase"
            >
              {shortDate(day.date)}
            </h2>
            {day.long && (
              <p className="mb-3 font-typewriter text-typed leading-[1.1] text-gold">
                {longWeekendLine(day.long, today)}
              </p>
            )}
            {day.holiday && (
              <Item
                icon={
                  <Badge
                    size="ticket"
                    className={
                      day.holiday.kind === "public"
                        ? "border-holiday text-holiday"
                        : "border-gold text-gold"
                    }
                  >
                    <HolidayDrawing
                      icon={day.holiday.icon}
                      className="size-5 fill-none stroke-[1.5]"
                    />
                  </Badge>
                }
                name={day.holiday.name}
                line={
                  day.holiday.kind === "public"
                    ? calendarText.publicHoliday
                    : calendarText.festival
                }
              />
            )}
            {day.events.map((event) => {
              const area = areas.find(({ id }) => id === event.areaId)?.name;
              return (
                <Item
                  key={event.id}
                  icon={<CategoryIcon type={event.type} size="ticket" />}
                  name={
                    // Taller than it looks, so it is easy to tap
                    <Link
                      href={`/events/${event.id}`}
                      onClick={onClose}
                      className="-my-2.5 flex min-h-tap items-center"
                    >
                      {event.name}
                    </Link>
                  }
                  line={`${eventTypes[event.type]} · ${area}`}
                >
                  {event.date < today ? (
                    <p className="font-hand text-hand text-rust">
                      {eventText.over}
                    </p>
                  ) : (
                    <a
                      href={googleCalendarLink(
                        `${event.name} · ${area}`,
                        event.date,
                      )}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${buttons.addToCalendar}: ${event.name}`}
                      className={buttonStyle({ raised: true })}
                    >
                      {buttons.addToCalendar}
                    </a>
                  )}
                </Item>
              );
            })}
            <Button raised onClick={onClose}>
              {buttons.close}
            </Button>
          </div>
        </div>
      )}
    </Popup>
  );
}

// One holiday or event
function Item({
  icon,
  name,
  line,
  children,
}: {
  icon: ReactNode;
  name: ReactNode;
  line: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-2.5 border-b-2 border-dashed border-ink/35 pb-2">
      <h3 className="flex items-center font-poster text-ticket tracking-title uppercase">
        {icon}
        {name}
      </h3>
      <p className="mb-2 font-typewriter text-typed">{line}</p>
      {children}
    </div>
  );
}

// Such as "Long weekend · Thu 14 Jan – Sun 17 Jan · 28 days to go · take Fri 15 Jan off"
function longWeekendLine({ start, end, leave }: LongWeekend, today: string) {
  const days = daysBetween(today, start);
  const when =
    days > 0
      ? calendarText.daysToGo(days)
      : today <= end
        ? calendarText.onNow
        : calendarText.over;

  return [
    calendarText.longWeekend,
    `${shortDate(start)} – ${shortDate(end)}`,
    when,
    leave && calendarText.takeOff(shortDate(leave)),
  ]
    .filter(Boolean)
    .join(" · ");
}
