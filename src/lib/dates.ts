import { dates } from "@/content/text";

// "2026-12-19" becomes "Saturday 19 Dec 2026"
export function longDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay(); // 0 is Sunday
  return `${dates.weekdays[weekday]} ${day} ${dates.shortMonths[month - 1]} ${year}`;
}

// "2026-12-19" becomes "Sat 19 Dec"
export function shortDate(date: string) {
  const [weekday, day, month] = longDate(date).split(" ");
  return `${weekday.slice(0, 3)} ${day} ${month}`;
}
