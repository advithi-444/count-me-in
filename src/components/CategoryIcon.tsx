import type { ReactNode } from "react";
import type { CityEvent } from "@/data";

// The drawings are copied from the design file.
const ICONS: Record<CityEvent["type"], { ring: string; drawing: ReactNode }> = {
  events: {
    ring: "border-gold",
    drawing: (
      <polygon
        points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"
        className="fill-gold"
      />
    ),
  },
  party: {
    ring: "border-rust",
    drawing: (
      <>
        <rect
          x="2.5"
          y="6"
          width="19"
          height="12.5"
          rx="2"
          className="fill-page"
        />
        <rect
          x="5"
          y="8"
          width="14"
          height="5.5"
          rx="1"
          className="fill-rust"
        />
        <circle cx="9" cy="10.7" r="1.5" className="fill-card" />
        <circle cx="15" cy="10.7" r="1.5" className="fill-card" />
        <path d="M8 18.5l1.5-3h5l1.5 3" className="fill-none" />
      </>
    ),
  },
  workshops: {
    ring: "border-rust",
    drawing: (
      <g transform="rotate(-40 12 12)">
        <rect
          x="9"
          y="2.5"
          width="6"
          height="14"
          rx="1"
          className="fill-rust"
        />
        <path d="M9 16.5h6L12 22z" className="fill-gold" />
        <path d="M9 6h6M9 9h6" className="stroke-card" strokeWidth="1" />
      </g>
    ),
  },
};

// Only the drawing, for buttons
export function CategoryDrawing({
  type,
  className,
}: {
  type: CityEvent["type"];
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`flex-none fill-none stroke-ink stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      {ICONS[type].drawing}
    </svg>
  );
}

// The little round badge next to an event's name
export function CategoryIcon({
  type,
  size,
}: {
  type: CityEvent["type"];
  size?: "ticket";
}) {
  return (
    <Badge size={size} className={ICONS[type].ring}>
      <CategoryDrawing type={type} className="size-5" />
    </Badge>
  );
}

// The round badge on its own. Use className for the colour of the ring.
export function Badge({
  size,
  className,
  children,
}: {
  size?: "ticket"; // a little bigger
  className: string;
  children: ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={`mr-2.5 inline-grid ${size ? "size-badge-ticket" : "size-badge"} flex-none -rotate-5 place-items-center rounded-full border-[3.5px] bg-card align-middle shadow-badge ${className}`}
    >
      {children}
    </span>
  );
}
