"use client";

import { MapFrame } from "@/components/MapFrame";
import { cities, mapText } from "@/content/text";
import { useCity } from "@/lib/storage";
import { useDayPart } from "@/lib/today";
import { MangaloreMap } from "./MangaloreMap";
import { ManipalMap } from "./ManipalMap";

// The Home map. Its colours follow the time of day.
export function AreaMap() {
  const { city } = useCity();
  const dayPart = useDayPart();

  return (
    <MapFrame
      map={
        <svg
          viewBox="0 0 340 480"
          role="group"
          aria-label={mapText.label(cities[city])}
          className="block h-auto w-full touch-pan-y select-none"
        >
          {city === "mangalore" ? <MangaloreMap /> : <ManipalMap />}
          {dayPart === "evening" && (
            <rect
              width="340"
              height="480"
              className="pointer-events-none fill-gold mix-blend-multiply"
              opacity=".2"
            />
          )}
          {dayPart === "night" && (
            <rect
              width="340"
              height="480"
              className="pointer-events-none fill-night mix-blend-multiply"
              opacity=".52"
            />
          )}
        </svg>
      }
    >
      {/* Keeps its height while the phone works out the time */}
      <p className="mt-3 min-h-[1lh] -rotate-1 text-center font-hand text-map-note text-rust">
        {dayPart && mapText[dayPart]}
      </p>
    </MapFrame>
  );
}
