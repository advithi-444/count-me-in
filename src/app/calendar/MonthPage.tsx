import type { ReactNode, Ref } from "react";
import { CategoryDrawing } from "@/components/CategoryIcon";
import { calendarText, dates, eventTypes } from "@/content/text";
import type { CityEvent, Holiday } from "@/data";
import { daysIn, weekdayOf, type LongWeekend } from "@/lib/calendar";
import { shortDate } from "@/lib/dates";
import { HolidayDrawing } from "./HolidayDrawing";
import type { TicketDay } from "./Ticket";

const MOST_DOTS = 8; // in one day, as in the design

const DOT: Record<CityEvent["type"], string> = {
  events: "bg-gold",
  party: "bg-rust",
  workshops: "bg-rust",
};

type Marks = {
  today: string | null;
  events: CityEvent[];
  holidays: Holiday[];
  longWeekends: LongWeekend[];
  onOpen?: (day: TicketDay) => void; // when someone taps a marked day
};

// One paper page of the wall calendar.
// "torn" is the copy of the old page that falls away. It is only decoration.
export function MonthPage({
  month,
  torn = false,
  before,
  after,
  ref,
  ...marks
}: Marks & {
  month: string;
  torn?: boolean;
  before: ReactNode; // the two arrow buttons
  after: ReactNode;
  ref?: Ref<HTMLDivElement>;
}) {
  const [year, number] = month.split("-");
  const days = daysIn(month);
  const name = dates.months[Number(number) - 1];
  // In the design, long names run into the arrow: September on every phone,
  // and the other long ones on narrow phones
  const size =
    name.length > 8
      ? "text-month-long"
      : name.length > 7
        ? "text-month-long roomy:text-month"
        : "text-month";

  return (
    <div
      ref={ref}
      className="origin-top calendar-paper wrap-normal px-2 pt-8.5 pb-3 backface-hidden"
    >
      <div className="mb-2 flex items-center justify-between gap-1 zoomed:flex-wrap">
        {before}
        <div
          aria-live={torn ? undefined : "polite"}
          className="min-w-0 text-center zoomed:order-first zoomed:basis-full"
        >
          <h2
            className={`font-poster ${size} tracking-poster text-rust uppercase text-shadow-month`}
          >
            {name}
          </h2>
          <p className="text-button leading-[1.2] font-bold tracking-calendar">
            {year}
          </p>
        </div>
        {after}
      </div>
      <div
        // A new month fades in day by day
        key={month}
        className="grid grid-cols-7 border-t border-l border-calendar-line text-center"
      >
        {dates.weekdaysFromMonday.map((name, index) => (
          <div
            key={name}
            className={`border-r border-b border-calendar-line py-1.25 text-small zoomed:text-mini leading-[1.2] font-bold tracking-calendar zoomed:tracking-normal uppercase ${index === 5 ? "text-rust" : index === 6 ? "text-holiday" : ""}`}
          >
            {name}
          </div>
        ))}
        {Array.from({ length: weekdayOf(days[0]) }, (_, index) => (
          <div key={index} className="border-r border-b border-calendar-line" />
        ))}
        {days.map((date, index) => (
          <Day
            key={date}
            date={date}
            order={torn ? undefined : index}
            {...marks}
          />
        ))}
      </div>
      <Key />
    </div>
  );
}

function Day({
  date,
  order,
  today,
  events,
  holidays,
  longWeekends,
  onOpen,
}: Marks & {
  date: string;
  order?: number; // its turn to fade in, or nothing to stay still
}) {
  const weekday = weekdayOf(date);
  const onThisDay = events.filter((event) => event.date === date);
  const holiday = holidays.find((item) => item.date === date);
  // If two overlap, the later one is drawn, as in the design
  const long = longWeekends.findLast(
    ({ start, end }) => date >= start && date <= end,
  );
  const leave = longWeekends.some((item) => item.leave === date);
  const dots =
    onThisDay.length > MOST_DOTS
      ? onThisDay.slice(0, MOST_DOTS - 1)
      : onThisDay;
  const moves = order !== undefined;
  const marked = onThisDay.length > 0 || !!holiday || !!long;
  const current = date === today ? "date" : undefined;

  return (
    <div
      aria-current={marked ? undefined : current}
      style={moves ? { animationDelay: `${order * 14}ms` } : undefined}
      className={`relative min-h-18 min-w-0 border-r border-b border-calendar-line px-1 pb-0.75 text-left zoomed:px-0.5 font-poster text-day zoomed:text-toast tracking-title ${long ? "bg-long-weekend pt-3.75" : `pt-0.75 ${weekday > 4 ? "bg-weekend" : ""}`} ${weekday === 6 ? "text-holiday" : ""} ${leave ? "outline-2 -outline-offset-3 outline-rust outline-dashed" : ""} ${moves ? "motion-safe:animate-day-in" : ""}`}
    >
      {long && (
        <span
          aria-hidden="true"
          className={`absolute -inset-x-px top-0 h-3 bg-gold pl-1 font-sans text-postmark leading-3 font-bold tracking-[0.1em] whitespace-nowrap text-ink shadow-long-weekend ${date === long.start ? "z-2 rounded-l-[6px]" : "z-1"} ${date === long.end ? "rounded-r-[6px]" : ""}`}
        >
          {date === long.start && calendarText.longWeekend.toUpperCase()}
        </span>
      )}
      <span aria-hidden={marked}>{Number(date.slice(8))}</span>
      {weekday === 5 && (
        <span
          aria-hidden="true"
          className={`absolute right-1 size-2.5 saturday-star bg-gold ${long ? "top-4" : "top-1"}`}
        />
      )}
      {marked && (
        // The whole square can be tapped. Its label says what the little pictures mean.
        <button
          type="button"
          aria-haspopup="dialog"
          aria-current={current}
          aria-label={
            shortDate(date) +
            calendarText.day({
              events: onThisDay.length,
              holiday: holiday?.name,
              longWeekend: !!long,
            })
          }
          onClick={() => onOpen?.({ date, events: onThisDay, holiday, long })}
          className="absolute inset-0 z-4 cursor-pointer"
        />
      )}
      {onThisDay.length > 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0.75 bottom-1.25 flex flex-wrap justify-center gap-0.75"
        >
          {dots.map(({ id, type }) => (
            <i
              key={id}
              className={`size-1.75 flex-none rounded-full ${DOT[type]}`}
            />
          ))}
          {onThisDay.length > dots.length && (
            <small className="font-sans text-postmark leading-[7px] font-bold tracking-normal">
              +{onThisDay.length - dots.length}
            </small>
          )}
        </span>
      )}
      {holiday ? (
        <HolidayDrawing
          icon={holiday.icon}
          className={`absolute left-1 size-4.75 fill-current stroke-[2.2] [fill-opacity:0.2] ${long ? "top-9.75" : "top-6.75"} ${holiday.kind === "public" ? "text-holiday" : "text-gold"}`}
        />
      ) : (
        leave && (
          <span
            className={`absolute left-1 font-hand text-tiny leading-none tracking-normal whitespace-nowrap text-rust normal-case ${long ? "top-9.75" : "top-6.75"}`}
          >
            {calendarText.leave}
          </span>
        )
      )}
      {date === today && (
        // The hand-drawn red ring
        <svg
          viewBox="0 0 60 60"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.75 z-3 size-[calc(100%+6px)] overflow-visible fill-none stroke-today stroke-3 [stroke-linecap:round]"
        >
          <path
            pathLength="1"
            strokeDasharray="1"
            d="M9 30C6 14 24 5 40 8c14 3 20 15 15 28-5 13-24 20-38 14C9 47 6 38 9 26c2-8 11-15 22-16 6-1 10 0 14 2"
            className={moves ? "motion-safe:animate-ring-draw" : ""}
          />
        </svg>
      )}
    </div>
  );
}

// What the drawings and colours mean
function Key() {
  const item = "flex items-center gap-1";

  return (
    <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-tiny leading-[1.2] font-bold tracking-typed uppercase">
      <li className={item}>
        <FoodDrawing />
        {calendarText.food}
      </li>
      {(Object.keys(eventTypes) as CityEvent["type"][]).map((type) => (
        <li key={type} className={item}>
          <CategoryDrawing type={type} className="mr-0.75 size-4.5" />
          {eventTypes[type]}
        </li>
      ))}
      <li className={item}>
        <HolidayDrawing
          icon="flag"
          className="mr-0.75 size-3.5 fill-none stroke-[2.2] text-holiday"
        />
        {calendarText.publicHoliday}
      </li>
      <li className={item}>
        <HolidayDrawing
          icon="spark"
          className="mr-0.75 size-3.5 fill-none stroke-[2.2] text-gold"
        />
        {calendarText.festival}
      </li>
      <li className={item}>
        <i className="h-1.5 w-3 rounded-xs bg-gold" />
        {calendarText.longWeekend}
      </li>
    </ul>
  );
}

function FoodDrawing() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="mr-0.75 size-4.5 flex-none stroke-ink stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]"
    >
      <path
        d="M12 21C6 17 3.5 12 5 8c3-2 11-2 14 0 1.5 4-1 9-7 13z"
        className="fill-tomato"
      />
      <path
        d="M6.5 7.5c2-3 3.5-1 5.5-2 2 1 3.5-1 5.5 2-3 1-8 1-11 0z"
        className="fill-gold"
      />
      <g className="fill-card stroke-none">
        <circle cx="9" cy="12" r=".9" />
        <circle cx="13" cy="11" r=".9" />
        <circle cx="11" cy="15" r=".9" />
        <circle cx="15" cy="14" r=".9" />
      </g>
    </svg>
  );
}
