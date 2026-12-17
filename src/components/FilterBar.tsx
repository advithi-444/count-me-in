import { buttons } from "@/content/text";

// The thin strip under the top bar that says what is switched on
export function FilterBar({
  filters,
  onClear,
}: {
  filters: string[];
  onClear: () => void;
}) {
  return (
    <div className="sticky top-[calc(var(--spacing-top-bar-small)+env(safe-area-inset-top,0px))] z-10 -mx-page -mt-2 mb-stack flex items-center justify-between gap-2.5 border-b-2 border-ink bg-paper px-page py-1.5 text-small font-bold roomy:top-[calc(var(--spacing-top-bar)+env(safe-area-inset-top,0px))]">
      <span className="truncate">{filters.join(" · ")}</span>
      {/* The button looks small, but the area you can tap is full size */}
      <button
        type="button"
        onClick={onClear}
        aria-label={buttons.clearFilters}
        className="relative min-h-bar-button flex-none cursor-pointer rounded-button border-2 border-ink px-3 text-tiny tracking-button uppercase after:absolute after:-inset-2 motion-safe:active:translate-0.5"
      >
        {buttons.clear}
      </button>
    </div>
  );
}
