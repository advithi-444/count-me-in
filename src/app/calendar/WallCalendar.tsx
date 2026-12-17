"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { Button } from "@/components/Button";
import { calendarText } from "@/content/text";
import type { Area, CityEvent, Holiday } from "@/data";
import { addMonths, longWeekendsFrom } from "@/lib/calendar";
import { useCity } from "@/lib/storage";
import { useToday } from "@/lib/today";
import { MonthPage } from "./MonthPage";
import { Ticket, type TicketDay } from "./Ticket";

// Only holds the space until the phone knows the date. Nobody sees it.
const BEFORE_READY = "2026-12";

export function WallCalendar({
  events,
  holidays,
  areas,
}: {
  events: CityEvent[];
  holidays: Holiday[];
  areas: Pick<Area, "id" | "name">[];
}) {
  const { city } = useCity();
  const today = useToday();
  // Which month is showing, counted from this month, and the last page turned
  const [page, setPage] = useState<{
    offset: number;
    turn: number; // goes up with every tap
    from?: number; // the page that is falling away
  }>({ offset: 0, turn: 0 });
  const [ticket, setTicket] = useState<TicketDay>();
  const paper = useRef<HTMLDivElement>(null);
  const goingBack = useRef(false);

  const thisMonth = today?.slice(0, 7) ?? BEFORE_READY;
  const marks = {
    today,
    events: events.filter((event) => event.city === city),
    holidays,
    longWeekends: longWeekendsFrom(holidays),
  };

  // Going forward tears the old page off. Going back flips a page down.
  // Phones set to show less movement just change the month.
  function turn(step: 1 | -1) {
    const moves = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    goingBack.current = moves && step < 0;
    setPage(({ offset, turn }) => ({
      offset: offset + step,
      turn: turn + 1,
      from: moves && step > 0 ? offset : undefined,
    }));
  }

  useEffect(() => {
    if (!goingBack.current) return;
    goingBack.current = false;
    paper.current?.animate(
      [
        { transform: "rotateX(85deg)", opacity: 0.4 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 600, easing: "ease-out" },
    );
  }, [page.turn]);

  return (
    <section className={`mb-section ${today ? "" : "invisible"}`}>
      <div className="relative mb-5.5 -rotate-[1.3deg] border-3 border-ink bg-gold px-3 pt-6.5 pb-4 shadow-hard-rust">
        <div className="relative perspective-[900px]">
          <Spiral />
          {page.from !== undefined && (
            <div
              key={page.turn}
              aria-hidden="true"
              inert
              onAnimationEnd={() =>
                setPage((now) => ({ ...now, from: undefined }))
              }
              className="pointer-events-none absolute inset-x-0 top-0 z-4 animate-page-tear"
            >
              <MonthPage
                {...marks}
                torn
                month={addMonths(thisMonth, page.from)}
                before={<Arrow>←</Arrow>}
                after={<Arrow>→</Arrow>}
              />
            </div>
          )}
          <MonthPage
            {...marks}
            ref={paper}
            onOpen={setTicket}
            month={addMonths(thisMonth, page.offset)}
            before={
              <Arrow
                aria-label={calendarText.previous}
                onClick={() => turn(-1)}
              >
                ←
              </Arrow>
            }
            after={
              <Arrow aria-label={calendarText.next} onClick={() => turn(1)}>
                →
              </Arrow>
            }
          />
        </div>
        <Stickers />
      </div>
      <p className="text-small leading-[1.4]">{calendarText.samples}</p>
      {today && (
        <Ticket
          day={ticket}
          today={today}
          areas={areas}
          onClose={() => setTicket(undefined)}
        />
      )}
    </section>
  );
}

function Arrow(props: ComponentProps<typeof Button>) {
  return <Button size="square" {...props} />;
}

// The metal rings along the top
function Spiral() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-4 z-6 grid h-8.5 grid-cols-12"
    >
      {Array.from({ length: 12 }, (_, index) => (
        <span key={index} className="relative">
          <i className="absolute top-0 left-1/2 -ml-1 spiral-wire h-8 w-2 rounded-[5px]" />
          <i className="absolute top-5 left-1/2 -ml-1.25 size-2.5 rounded-full bg-ink shadow-spiral-hole" />
        </span>
      ))}
    </div>
  );
}

// The smiley and the star, copied from the design file
function Stickers() {
  const look = "pointer-events-none absolute z-7 drop-shadow-sticker";

  return (
    <div aria-hidden="true">
      <svg
        viewBox="0 0 40 40"
        className={`${look} -right-3 -bottom-5 w-13.5 rotate-12`}
      >
        <circle cx="20" cy="20" r="19" className="fill-card" />
        <circle
          cx="20"
          cy="20"
          r="16"
          className="fill-smiley stroke-ink stroke-2"
        />
        <circle cx="14.5" cy="16" r="2" className="fill-ink" />
        <circle cx="25.5" cy="16" r="2" className="fill-ink" />
        <path
          d="M11 23c3 6 15 6 18 0"
          className="fill-none stroke-ink stroke-[2.2] [stroke-linecap:round]"
        />
      </svg>
      <svg
        viewBox="0 0 40 40"
        className={`${look} -bottom-3.5 -left-3 w-9.5 -rotate-14`}
      >
        <polygon
          points="20,3 25,15 38,16 28,25 31,38 20,31 9,38 12,25 2,16 15,15"
          className="fill-tomato stroke-card stroke-4 [paint-order:stroke] [stroke-linejoin:round]"
        />
      </svg>
    </div>
  );
}
