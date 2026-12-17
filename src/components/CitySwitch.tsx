"use client";

import { usePathname, useRouter } from "next/navigation";
import { cities, topBar, type City } from "@/content/text";
import { useCity } from "@/lib/storage";

export function CitySwitch() {
  const { city, setCity } = useCity();
  const router = useRouter();
  const pathname = usePathname();

  // An area belongs to one city, so from its page the switch goes back to the map.
  // On Places, it clears the filters, which may name an area.
  function choose(id: City) {
    setCity(id);
    if (pathname.startsWith("/areas/")) router.push("/");
    // A place page goes to the list for the new city.
    if (pathname.startsWith("/places/")) router.push("/places");
    if (pathname === "/places")
      window.history.replaceState(null, "", "/places");
  }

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
            onClick={() => choose(id)}
            className={`min-h-tap-small flex-1 cursor-pointer px-0.5 text-button-small font-bold tracking-button-small uppercase focus-visible:outline-3 focus-visible:-outline-offset-5 roomy:px-1.5 roomy:text-button roomy:tracking-button ${chosen ? "bg-gold text-ink focus-visible:outline-ink" : "text-paper focus-visible:outline-gold"}`}
          >
            {cities[id]}
          </button>
        );
      })}
    </div>
  );
}
