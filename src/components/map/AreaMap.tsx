"use client";

import { useRef, useState, type MouseEvent } from "react";
import { MapFrame } from "@/components/MapFrame";
import { cities, mapText, mapTimes } from "@/content/text";
import type { Area } from "@/data";
import { useCity } from "@/lib/storage";
import { useDayPart, type DayPart } from "@/lib/today";
import { AreaInfo } from "./AreaInfo";
import { AreaPin, PinDrawing } from "./AreaPin";
import { MangaloreMap } from "./MangaloreMap";
import { ManipalMap } from "./ManipalMap";
import { MapKey } from "./MapKey";
import { Sky } from "./Sky";

// Each time of day has its own colours in globals.css. Sunrise is the normal set.
const COLOURS = { sunrise: "", sunset: "map-sunset", night: "map-night" };

// The Home map. It follows the clock until someone picks a time of day.
export function AreaMap({ areas }: { areas: Area[] }) {
  const { city } = useCity();
  const clock = useDayPart();
  const [picked, setPicked] = useState<DayPart | null>(null);
  const time = picked ?? clock ?? "sunrise";
  const [choice, setChoice] = useState({ city, id: "" });
  const map = useRef<SVGSVGElement>(null);

  // Changing city clears the chosen pin
  if (choice.city !== city) setChoice({ city, id: "" });

  const here = areas.filter((area) => area.city === city);
  const chosen = here.find((area) => area.id === choice.id);

  // Closing the window clears the pin, and puts the keyboard back on it
  function close(event: MouseEvent) {
    const pins = map.current?.querySelectorAll<SVGGElement>("[role=button]");
    const tapped = event.detail > 0; // a key press counts as 0 taps
    if (chosen)
      pins?.[here.indexOf(chosen)]?.focus({ preventScroll: tapped });
    setChoice({ city, id: "" });
  }

  return (
    <MapFrame
      className={COLOURS[time]}
      map={
        <svg
          ref={map}
          viewBox="0 0 340 480"
          role="group"
          aria-label={mapText.label(cities[city])}
          className="block h-auto w-full touch-pan-y select-none"
        >
          {city === "mangalore" ? <MangaloreMap /> : <ManipalMap />}
          <Sky city={city} time={time} />
          {here.map((area) => (
            <AreaPin
              key={area.id}
              area={area}
              chosen={area === chosen}
              onChoose={() => setChoice({ city, id: area.id })}
            />
          ))}
          {chosen && (
            <PinDrawing key={chosen.id} area={chosen} chosen />
          )}
        </svg>
      }
    >
      <MapKey city={city} />
      <div
        role="group"
        aria-label={mapText.times}
        className="mt-3.5 flex border-b-2 border-ink"
      >
        {(Object.keys(mapTimes) as DayPart[]).map((id) => {
          const on = id === (picked ?? clock);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setPicked(id)}
              className={`min-h-tap flex-1 cursor-pointer border-b-5 px-1.5 text-button font-bold tracking-button zoomed:px-0 zoomed:text-tiny zoomed:tracking-normal uppercase motion-safe:active:translate-0.5 ${on ? "border-rust bg-ink text-rust" : "border-transparent"}`}
            >
              {mapTimes[id]}
            </button>
          );
        })}
      </div>
      <AreaInfo area={chosen} onClose={close} />
    </MapFrame>
  );
}
