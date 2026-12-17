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
export function googleCalendarLink(
  title: string,
  date: string,
  details?: string,
) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${compactDate(date)}/${compactDate(date, 1)}`,
  });
  if (details) params.set("details", details);
  return `https://calendar.google.com/calendar/render?${params}`;
}

// Opens Google Maps and searches for a place or an area, or the whole city if there is no name
export function googleMapsLink(name: string, city: City) {
  const params = new URLSearchParams({
    api: "1",
    query: name ? `${name}, ${cities[city]}` : cities[city],
  });
  return `https://www.google.com/maps/search/?${params}`;
}

// These two use %20 for spaces, because some versions of the apps show a "+" as it is

// Opens WhatsApp with the message filled in. The person picks the chat and presses send.
export function whatsAppLink(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

// The same for Telegram
export function telegramLink(message: string, url: string) {
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(message)}`;
}
