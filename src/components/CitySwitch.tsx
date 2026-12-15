"use client";

import { cities, topBar, type City } from "@/content/text";
import { useCity } from "@/lib/storage";

export function CitySwitch() {
  const { city, setCity } = useCity();

  return (
    <div
      role="group"
      aria-label={topBar.city}
      className="flex flex-1 overflow-hidden rounded-pill border-2 border-paper"
    >
      {(Object.keys(cities) as City[]).map((id) => {
        const chosen = id === city;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={chosen}
            onClick={() => setCity(id)}
            className={`min-h-tap-small flex-1 cursor-pointer px-0.5 text-button-small font-bold tracking-button-small uppercase focus-visible:outline-3 focus-visible:-outline-offset-5 roomy:px-1.5 roomy:text-button roomy:tracking-button ${chosen ? "bg-gold text-ink focus-visible:outline-ink" : "text-paper focus-visible:outline-gold"}`}
          >
            {cities[id]}
          </button>
        );
      })}
    </div>
  );
}
