import type { Holiday } from "@/data";

// Dates are written year-month-day, such as 2026-12-19. Months are 2026-12.

const toText = (date: Date) => date.toISOString().slice(0, 10);

export function addDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  return toText(new Date(Date.UTC(year, month - 1, day + days)));
}

export function addMonths(month: string, months: number) {
  const [year, number] = month.split("-").map(Number);
  return toText(new Date(Date.UTC(year, number - 1 + months, 1))).slice(0, 7);
}

// 0 is Monday and 6 is Sunday, because our calendar starts on Monday
export function weekdayOf(date: string) {
  return (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
}

// Every date in a month, in order
export function daysIn(month: string) {
  const days = [];
  for (let day = `${month}-01`; day.startsWith(month); day = addDays(day, 1))
    days.push(day);
  return days;
}

export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

export type LongWeekend = {
  start: string;
  end: string;
  holiday: string;
  leave?: string; // the day to take off, if it needs one
};

// The design's rules. A holiday on Friday or Monday makes a long weekend.
// On Thursday or Tuesday, it does if you also take the day in between off.
export function longWeekendsFrom(holidays: Holiday[]): LongWeekend[] {
  return holidays.flatMap(({ date, name }) => {
    const weekend = (from: number, to: number, leave?: number) => ({
      start: addDays(date, from),
      end: addDays(date, to),
      holiday: name,
      leave: leave === undefined ? undefined : addDays(date, leave),
    });
    switch (weekdayOf(date)) {
      case 0: // Monday
        return weekend(-2, 0);
      case 1: // Tuesday
        return weekend(-3, 0, -1);
      case 3: // Thursday
        return weekend(0, 3, 1);
      case 4: // Friday
        return weekend(0, 2);
      default:
        return [];
    }
  });
}
