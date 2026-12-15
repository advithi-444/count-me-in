import type { BusRoute } from "../types";

// Copied from design-reference/Count_Me_In_calendar_v37.html.
// Sample timings. Replace them with the real timetable before launch.
export const busRoutes: BusRoute[] = [
  {
    id: "mangalore-city-to-nitk-surathkal",
    city: "mangalore",
    name: "City → NITK Surathkal",
    frequency: "every ~20 min",
    lastBus: "21:30",
    isSample: true,
  },
  {
    id: "mangalore-city-to-panambur",
    city: "mangalore",
    name: "City → Panambur",
    frequency: "every ~30 min",
    lastBus: "21:00",
    isSample: true,
  },
  {
    id: "manipal-manipal-to-udupi",
    city: "manipal",
    name: "Manipal → Udupi",
    frequency: "every ~10 min",
    lastBus: "21:30",
    isSample: true,
  },
  {
    id: "manipal-manipal-to-malpe",
    city: "manipal",
    name: "Manipal → Malpe",
    frequency: "every ~30 min",
    lastBus: "20:30",
    isSample: true,
  },
];
