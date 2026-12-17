"use client";

import { useState } from "react";
import { MapFrame } from "@/components/MapFrame";
import { cities, mapText } from "@/content/text";
import type { Area } from "@/data";
import { useCity } from "@/lib/storage";
import { useDayPart } from "@/lib/today";
import { AreaInfo } from "./AreaInfo";
import { AreaPin, PinDrawing } from "./AreaPin";
import { MangaloreMap } from "./MangaloreMap";
import { ManipalMap } from "./ManipalMap";

// The Home map. Its colours follow the time of day.
export function AreaMap({ areas }: { areas: Area[] }) {
  const { city } = useCity();
  const dayPart = useDayPart();
  const [choice, setChoice] = useState({ city, id: "" });

  // Changing city clears the chosen pin
  if (choice.city !== city) setChoice({ city, id: "" });

  const here = areas.filter((area) => area.city === city);
  const index = here.findIndex((area) => area.id === choice.id);
  const chosen: Area | undefined = here[index];

  return (
    <MapFrame
      map={
        <svg
          viewBox="0 0 340 480"
          role="group"
          aria-label={mapText.label(cities[city])}
          className="old-map-colours block h-auto w-full touch-pan-y select-none"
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
          {here.map((area, i) => (
            <AreaPin
              key={area.id}
              area={area}
              index={i}
              chosen={area === chosen}
              onChoose={() => setChoice({ city, id: area.id })}
            />
          ))}
          {chosen && (
            <PinDrawing key={chosen.id} area={chosen} index={index} chosen />
          )}
        </svg>
      }
    >
      {/* Keeps its height while the phone works out the time */}
      <p className="mt-3 min-h-[1lh] -rotate-1 text-center font-hand text-map-note text-rust">
        {dayPart && mapText[dayPart]}
      </p>
      <AreaInfo area={chosen} />
    </MapFrame>
  );
}
