import { useSyncExternalStore } from "react";

// Dates are written year-month-day, such as 2026-12-19
function toText(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// Check the date again whenever someone comes back to the app
function subscribe(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

// Today on this phone. It is null until the page has loaded on the phone.
export function useToday() {
  return useSyncExternalStore(
    subscribe,
    () => toText(new Date()),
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
