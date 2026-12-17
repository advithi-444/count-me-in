import type { MouseEvent } from "react";
import Link from "@/components/Link";
import { buttonStyle } from "@/components/Button";
import { WindowBar } from "@/components/WindowBar";
import { buttons, mapText } from "@/content/text";
import type { Area } from "@/data";
import { googleMapsLink } from "@/lib/links";

// The box below the map. It tells you about the pin you tapped,
// and looks like an old computer window.
export function AreaInfo({
  area,
  onClose,
}: {
  area?: Area;
  onClose: (event: MouseEvent) => void;
}) {
  return (
    // Screen readers read the new area out loud
    <div aria-live="polite" className="mt-3">
      {area ? (
        <div className="border-2 border-ink bg-paper shadow-window">
          <WindowBar title={mapText.window} onClose={onClose} />
          <div className="px-3.5 pt-3 pb-4">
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
        </div>
      ) : (
        <p className="border-2 border-dashed border-ink bg-paper px-3 py-2.5 text-center font-hand text-hand text-rust">
          {mapText.tapPin}
        </p>
      )}
    </div>
  );
}
