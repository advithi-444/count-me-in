import { useSyncExternalStore } from "react";

// Dates are written year-month-day, such as 2026-12-19
function toText(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// Check the clock every minute, and whenever someone comes back to the app
function subscribe(listener: () => void) {
  const timer = setInterval(listener, 60_000);
  document.addEventListener("visibilitychange", listener);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", listener);
  };
}

// Today on this phone. It is null until the page has loaded on the phone.
export function useToday() {
  return useSyncExternalStore(
    subscribe,
    () => toText(new Date()),
    () => null,
  );
}

export type DayPart = "sunrise" | "sunset" | "night";

// The design's times: sunrise from 5 am, sunset from 4 pm, night from 7 pm
function dayPart(): DayPart {
  const hour = new Date().getHours();
  if (hour >= 19 || hour < 5) return "night";
  return hour >= 16 ? "sunset" : "sunrise";
}

// The time of day on this phone. It is null until the page has loaded on the phone.
export function useDayPart() {
  return useSyncExternalStore(subscribe, dayPart, () => null);
}

// The hour on this phone, from 0 to 23. It is null until the page has loaded on the phone.
export function useHour() {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getHours(),
    () => null,
  );
}

// What is left of this weekend: Saturday and Sunday, or only Sunday on a Sunday
export function weekendFrom(today: string) {
  const [year, month, day] = today.split("-").map(Number);
  const weekday = new Date(year, month - 1, day).getDay(); // 0 is Sunday
  const add = (days: number) => toText(new Date(year, month - 1, day + days));
  return weekday === 0 ? [today] : [add(6 - weekday), add(7 - weekday)];
}

// The next Saturday. On a Saturday it is the one a week later, as in the design.
export function nextSaturday(today: string) {
  const [year, month, day] = today.split("-").map(Number);
  const weekday = new Date(year, month - 1, day).getDay(); // 0 is Sunday
  return toText(new Date(year, month - 1, day + (6 - weekday || 7)));
}

// The date and time on this phone, to the minute. It is null until the page has loaded on the phone.
export function useNow() {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60_000) * 60_000,
    () => null,
  );
}

// When to leave for a bus, such as 30 minutes before 21:30. If that has passed today, it is tomorrow's.
export function nextReminder(busTime: string, minutesBefore: number, now: number) {
  const [hour, minute] = busTime.split(":").map(Number);
  const time = new Date(now);
  time.setHours(hour, minute - minutesBefore, 0, 0);
  if (time.getTime() <= now) time.setDate(time.getDate() + 1);
  return time;
}
