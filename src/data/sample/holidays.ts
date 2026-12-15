import type { Holiday } from "../types";

// Copied from design-reference/Count_Me_In_calendar_v37.html.
// Someone must check these dates before launch.
export const holidays: Holiday[] = [
  {
    date: "2026-12-25",
    name: "Christmas",
    kind: "public",
    icon: "tree",
  },
  {
    date: "2027-01-01",
    name: "New Year’s Day",
    kind: "festival",
    icon: "spark",
  },
  {
    date: "2027-01-14",
    name: "Makar Sankranti",
    kind: "festival",
    icon: "kite",
  },
  {
    date: "2027-01-26",
    name: "Republic Day",
    kind: "public",
    icon: "flag",
  },
  {
    date: "2027-03-06",
    name: "Maha Shivratri",
    kind: "public",
    icon: "trident",
  },
  {
    date: "2027-03-22",
    name: "Holi",
    kind: "public",
    icon: "drop",
  },
  {
    date: "2027-03-26",
    name: "Good Friday",
    kind: "public",
    icon: "cross",
  },
];
