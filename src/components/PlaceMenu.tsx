"use client";

import { useEffect, useId, useRef, useState } from "react";
import { showToast } from "@/components/Toast";
import { WindowBar } from "@/components/WindowBar";
import { menuText, type City } from "@/content/text";
import { googleMapsLink, whatsAppLink } from "@/lib/links";
import { toggleReported, useStored } from "@/lib/storage";

const ITEM =
  "flex min-h-tap w-full cursor-pointer items-center justify-center px-3.5 font-typewriter text-toast";

// The ⋯ button on a place card, with Share and Report outdated
export function PlaceMenu({
  place: { id, name, city },
}: {
  place: { id: string; name: string; city: City };
}) {
  const [open, setOpen] = useState(false);
  const flagged = useStored().reported.includes(id);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // A tap anywhere else, or the Esc key, closes the menu
  useEffect(() => {
    if (!open) return;
    function onTap(event: PointerEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("pointerdown", onTap);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onTap);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function report() {
    toggleReported(id);
    setOpen(false);
    button.current?.focus();
    showToast(flagged ? menuText.unflagged : menuText.flagged);
  }

  return (
    <div ref={box}>
      {/* It looks small, but the area you can tap is full size */}
      <button
        ref={button}
        type="button"
        aria-label={`${menuText.more}: ${name}`}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        className="absolute top-4.5 right-4.5 z-6 grid size-9.5 cursor-pointer place-items-center rounded-button border-2 border-ink bg-cream/95 text-name leading-none font-bold shadow-dots after:absolute after:-inset-1.25 motion-safe:active:translate-0.5"
      >
        ⋯
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute top-15.5 right-4.5 z-7 min-w-menu border-2 border-ink bg-cream shadow-window"
        >
          <WindowBar title={menuText.window} />
          <a
            href={whatsAppLink(`${name} ${googleMapsLink(name, city)}`)}
            target="_blank"
            rel="noopener"
            aria-label={`${menuText.share}: ${name}`}
            onClick={() => setOpen(false)}
            className={`border-b border-dashed border-ink/40 ${ITEM}`}
          >
            {menuText.share}
          </a>
          <button type="button" onClick={report} className={ITEM}>
            {flagged ? menuText.undo : menuText.report}
          </button>
        </div>
      )}
    </div>
  );
}
