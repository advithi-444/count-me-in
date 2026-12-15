import type { KeyboardEvent } from "react";
import type { Area } from "@/data";

// The pink star behind a chosen pin: 8 points, around the middle of the pin's head
const STAR = Array.from({ length: 16 }, (_, i) => {
  const angle = (Math.PI * i) / 8 - Math.PI / 2;
  const radius = i % 2 ? 14 : 22;
  return `${(radius * Math.cos(angle)).toFixed(1)},${(-24 + radius * Math.sin(angle)).toFixed(1)}`;
}).join(" ");

// Each label leans a little differently, as if stuck on by hand
const TILTS = [-2.5, 2, -1.5, 2.5, -2];

// The numbers here are copied from the design file
function layout(area: Area, chosen: boolean) {
  const { x, y, label } = area.pin;
  const scale = chosen ? 1.28 : 1;
  const fontSize = chosen ? 19 : 16;
  const width = Math.round(area.name.length * (chosen ? 7.4 : 6.4) + 28);
  const height = chosen ? 27 : 23;
  const headY = y - 24 * scale;
  const sideways = 14 * scale + width / 2 + 3;

  const labelX =
    label === "right" ? x + sideways : label === "left" ? x - sideways : x;
  const labelY =
    label === "top" ? headY - 14 * scale - height / 2 - 3 : headY;

  return {
    scale,
    fontSize,
    width,
    height,
    headY,
    // Keep the label inside the map
    labelX: Math.max(width / 2 + 6, Math.min(334 - width / 2, labelX)),
    labelY: Math.max(height / 2 + 6, labelY),
  };
}

// The pin and its label. The map draws the chosen one last, so nothing covers it.
export function PinDrawing({
  area,
  index,
  chosen,
}: {
  area: Area;
  index: number;
  chosen: boolean;
}) {
  const { scale, fontSize, width, height, labelX, labelY } = layout(
    area,
    chosen,
  );

  return (
    <g className="pointer-events-none">
      <g transform={`translate(${area.pin.x} ${area.pin.y}) scale(${scale})`}>
        <ellipse
          cx="3"
          cy="1"
          rx="9"
          ry="3.2"
          className="fill-ink"
          opacity=".3"
        />
        {chosen && (
          <ellipse
            rx="12"
            ry="4.5"
            fill="none"
            className="origin-center stroke-rust [transform-box:fill-box] motion-safe:animate-pin-pulse"
            strokeWidth="3"
          />
        )}
        <g
          className={`stroke-ink ${chosen ? "motion-safe:animate-pin-drop" : "transition-transform group-hover/pin:-translate-y-[3px] motion-reduce:transition-none"}`}
          strokeLinejoin="round"
        >
          {chosen && (
            <polygon points={STAR} className="fill-pink" strokeWidth="1.6" />
          )}
          <path
            d="M0 0C-3 -8 -12 -13 -12 -24A12 12 0 1 1 12 -24C12 -13 3 -8 0 0Z"
            className={chosen ? "fill-gold" : "fill-rust"}
            strokeWidth="2.6"
          />
          <circle
            cy="-24"
            r="4.8"
            className={chosen ? "fill-ink" : "fill-paper"}
            strokeWidth="1.4"
          />
          <path
            d="M-8 -29A9 9 0 0 1 -3 -33"
            fill="none"
            className="stroke-card"
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".7"
          />
        </g>
      </g>
      <g
        transform={`translate(${labelX} ${labelY}) rotate(${TILTS[index % TILTS.length]})`}
      >
        <rect
          x={-width / 2 + 2.5}
          y={-height / 2 + 3}
          width={width}
          height={height}
          rx="5"
          className="fill-ink"
        />
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx="5"
          className={`stroke-ink ${chosen ? "fill-rust" : "fill-card"}`}
          strokeWidth="2"
        />
        <circle
          cx={-width / 2 + 8}
          r="2.3"
          className="fill-paper stroke-ink"
          strokeWidth="1.3"
        />
        <text
          x="4"
          y={fontSize * 0.34}
          textAnchor="middle"
          fontSize={fontSize}
          className={`font-hand font-bold ${chosen ? "fill-card" : "fill-ink"}`}
        >
          {area.name}
        </text>
      </g>
    </g>
  );
}

// The part you tap: the pin's head and its label
export function AreaPin({
  area,
  index,
  chosen,
  onChoose,
}: {
  area: Area;
  index: number;
  chosen: boolean;
  onChoose: () => void;
}) {
  const { scale, width, height, headY, labelX, labelY } = layout(area, chosen);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault(); // stops the space bar scrolling the page
    onChoose();
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={area.name}
      aria-pressed={chosen}
      onClick={onChoose}
      onKeyDown={onKeyDown}
      className="group/pin cursor-pointer outline-none"
    >
      <rect
        x={labelX - width / 2}
        y={labelY - height / 2}
        width={width}
        height={height}
        fill="transparent"
      />
      <circle cx={area.pin.x} cy={headY} r={24 * scale} fill="transparent" />
      {!chosen && <PinDrawing area={area} index={index} chosen={false} />}
      {/* The dashed ring that shows where the keyboard is */}
      <circle
        cx={area.pin.x}
        cy={headY}
        r={chosen ? 33 : 19}
        fill="none"
        className="stroke-teal opacity-0 group-focus-visible/pin:opacity-100"
        strokeWidth="3"
        strokeDasharray="4 3"
      />
    </g>
  );
}
