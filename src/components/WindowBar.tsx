import type { MouseEvent } from "react";
import { buttons } from "@/content/text";

const SQUARE =
  "grid place-items-center rounded-button border-2 border-ink bg-paper text-toast leading-none text-ink shadow-window-button";

// The title bar of an old computer window. Only the × does something.
// The other two squares are decoration. Without onClose it is only a title.
export function WindowBar({
  title,
  onClose,
}: {
  title: string;
  onClose?: (event: MouseEvent) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-gold py-1 pr-1.25 pl-2.5 text-toast leading-[1.2] font-bold tracking-window text-card uppercase">
      {title}
      {onClose && (
        <span className="flex items-center gap-1">
          <span aria-hidden="true" className={`h-5 w-5.5 ${SQUARE}`}>
            _
          </span>
          <span aria-hidden="true" className={`h-5 w-5.5 ${SQUARE}`}>
            □
          </span>
          {/* The × looks small, but the area you can tap is full size */}
          <button
            type="button"
            aria-label={buttons.close}
            onClick={onClose}
            className={`relative h-6.5 w-7 cursor-pointer after:absolute after:-inset-2.75 motion-safe:active:translate-0.5 ${SQUARE}`}
          >
            ×
          </button>
        </span>
      )}
    </div>
  );
}
