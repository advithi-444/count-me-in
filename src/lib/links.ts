import { cities, type City } from "@/content/text";

// Links to other apps. They are plain links, so nothing needs a password or a key.

// "2026-12-19" becomes 20261219. Add days for the day after.
function compactDate(date: string, addDays = 0) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + addDays))
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "");
}

// Opens Google Calendar with an all-day event filled in
export function googleCalendarLink(title: string, date: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${compactDate(date)}/${compactDate(date, 1)}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

// Opens Google Maps and searches for a place or an area
export function googleMapsLink(name: string, city: City) {
  const params = new URLSearchParams({
    api: "1",
    query: `${name}, ${cities[city]}`,
  });
  return `https://www.google.com/maps/search/?${params}`;
}
