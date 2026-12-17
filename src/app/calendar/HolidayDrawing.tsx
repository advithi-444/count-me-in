import type { ReactNode } from "react";
import type { Holiday } from "@/data";

// The drawings are copied from the design file
const DRAWINGS: Record<Holiday["icon"], ReactNode> = {
  tree: (
    <>
      <path d="M12 3l5 7h-3l4 6H6l4-6H7z" />
      <path d="M12 16v5" />
    </>
  ),
  spark: (
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  ),
  flag: <path d="M6 21V4M6 5h11l-2 4 2 4H6" />,
  drop: <path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z" />,
  cross: <path d="M12 3v18M7 8h10" />,
  kite: <path d="M12 2l6 7-6 9-6-9zM12 2v16M6 9h12M12 18c1 2 2 3 4 3" />,
  trident: <path d="M12 21V8M7 4v5a5 5 0 0010 0V4M12 3v5" />,
};

export function HolidayDrawing({
  icon,
  className,
}: {
  icon: Holiday["icon"];
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`flex-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      {DRAWINGS[icon]}
    </svg>
  );
}
