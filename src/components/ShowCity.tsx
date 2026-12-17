"use client";

import { useEffect } from "react";
import type { City } from "@/content/text";
import { setCity } from "@/lib/storage";

// Put this on a page that belongs to one city. Opening the page, such as from
// a friend's link, moves the city switch to that city. It draws nothing.
export function ShowCity({ city }: { city: City }) {
  useEffect(() => setCity(city), [city]);
  return null;
}
