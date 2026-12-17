import Link from "next/link";
import { buttonStyle } from "@/components/Button";
import { buttons, mapText } from "@/content/text";
import type { Area } from "@/data";
import { googleMapsLink } from "@/lib/links";

// The box below the map. It tells you about the pin you tapped.
export function AreaInfo({ area }: { area?: Area }) {
  return (
    // Screen readers read the new area out loud
    <div aria-live="polite" className="mt-3">
      {area ? (
        <div className="border-2 border-ink bg-paper px-inner py-3.5 shadow-hard-gold-small">
          <h2 className="font-poster text-heading tracking-poster uppercase">
            {area.name}
          </h2>
          <p className="mt-0.5 mb-1 font-hand text-hand leading-[1.05]">
            {area.vibe}
          </p>
          <p className="mb-2.5 text-small">
            {mapText.fromCampus(area.minutesFromCampus)}
          </p>
          <div className="flex flex-wrap gap-row">
            <Link
              href={`/areas/${area.id}`}
              className={buttonStyle({ colour: "dark", raised: true })}
            >
              {buttons.seeArea}
            </Link>
            <a
              href={googleMapsLink(area.name, area.city)}
              target="_blank"
              rel="noopener"
              className={buttonStyle({ raised: true })}
            >
              {buttons.openInMaps}
            </a>
          </div>
        </div>
      ) : (
        <p className="border-2 border-dashed border-ink bg-paper px-3 py-2.5 text-center font-hand text-hand text-rust">
          {mapText.tapPin}
        </p>
      )}
    </div>
  );
}
