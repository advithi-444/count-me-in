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
    // A place or event page goes to the list for the new city.
    if (pathname.startsWith("/places/")) router.push("/places");
    if (pathname.startsWith("/events/")) router.push("/events");
    if (pathname === "/places")
      window.history.replaceState(null, "", "/places");
  }

  return (
    <div
      role="group"
      aria-label={topBar.city}
      className="flex flex-1 gap-1"
    >
      {(Object.keys(cities) as City[]).map((id) => {
        const chosen = id === city;
        return (
          // The area you can tap is a little taller than the button looks
          <button
            key={id}
            type="button"
            aria-pressed={chosen}
            onClick={() => choose(id)}
            className={`relative min-h-tap-small flex-1 cursor-pointer border-b-4 px-0.5 text-button-small font-bold tracking-button-small text-paper uppercase focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-gold motion-safe:active:translate-0.5 roomy:px-1.5 roomy:text-button roomy:tracking-button after:absolute after:inset-x-0 after:-top-0.5 after:-bottom-1.5 ${chosen ? "border-gold" : "border-transparent opacity-60 focus-visible:opacity-100"}`}
          >
            {cities[id]}
          </button>
        );
      })}
    </div>
  );
}
