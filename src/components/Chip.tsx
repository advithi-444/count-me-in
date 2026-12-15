import type { ReactNode } from "react";
import { Button } from "@/components/Button";

// A filter pill. It turns teal when chosen.
export function Chip({
  chosen,
  onClick,
  children,
}: {
  chosen: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      colour={chosen ? "teal" : "plain"}
      aria-pressed={chosen}
      onClick={onClick}
      className="flex-none snap-start"
    >
      {children}
    </Button>
  );
}

// A row of chips that scrolls sideways, right to the edges of the screen
export function ChipRow({
  label,
  children,
}: {
  label: string; // read aloud by screen readers, not shown
  children: ReactNode;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-page flex snap-x snap-proximity scroll-px-page gap-row overflow-x-auto px-page py-2 [scrollbar-width:none]"
    >
      {children}
    </div>
  );
}
