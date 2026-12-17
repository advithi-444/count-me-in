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

// The design's times: evening from 5 pm, night from 7:30 pm to 5:30 am
function dayPart() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  if (hour >= 19.5 || hour < 5.5) return "night";
  return hour >= 17 ? "evening" : "day";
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
