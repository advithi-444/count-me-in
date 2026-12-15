// Small drawings shared by both maps, copied from the design file.
// x and y say where each one sits on the map, which is 340 wide and 480 tall.

type Spot = { x: number; y: number; scale?: number };

export function Palm({ x, y, scale = 1, flip = false }: Spot & { flip?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      className="stroke-ink"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 0C2 -8 1 -16 4 -24" fill="none" strokeWidth="2.4" />
      <g className="fill-green">
        <path d="M4 -24C-4 -30 -12 -26 -15 -19C-8 -23 -2 -23 4 -24Z" />
        <path d="M4 -24C12 -31 20 -27 22 -19C15 -23 9 -23 4 -24Z" />
        <path d="M4 -24C2 -33 8 -38 14 -38C10 -34 8 -30 4 -24Z" />
        <path d="M4 -24C2 -32 -4 -36 -10 -35C-6 -31 -2 -28 4 -24Z" />
      </g>
    </g>
  );
}

export function Gull({ x, y, scale = 1 }: Spot) {
  const wing = `q${3.5 * scale} ${-6 * scale} ${7 * scale} 0`;
  return (
    <path
      d={`M${x - 7 * scale} ${y}${wing}${wing}`}
      fill="none"
      className="stroke-ink"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity=".8"
    />
  );
}

export function Boat({ x, y, scale = 1, tilt = 0 }: Spot & { tilt?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}
      className="stroke-ink"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M-13 0H13L9 7H-9Z" className="fill-rust" />
      <path d="M0 -1V-21L11 -3Z" className="fill-card" />
      <path d="M0 -1V-16L-8 -3Z" className="fill-gold" />
    </g>
  );
}

export function Compass({ x, y }: Spot) {
  return (
    <g transform={`translate(${x} ${y})`} className="stroke-ink">
      <circle r="23" className="fill-card" strokeWidth="2.4" />
      <circle r="18.5" fill="none" strokeWidth="1" strokeDasharray="2 3" />
      <path
        d="M-19 0L0 -4L0 4ZM19 0L0 -4L0 4Z"
        className="fill-gold"
        strokeWidth="1.2"
      />
      <path d="M0 -20L5 0L-5 0Z" className="fill-rust" strokeWidth="1.4" />
      <path d="M0 20L5 0L-5 0Z" className="fill-card" strokeWidth="1.4" />
      <circle r="2" className="fill-ink stroke-none" />
      <text
        y="-27"
        textAnchor="middle"
        fontSize="15"
        className="fill-ink stroke-paper font-hand font-bold [paint-order:stroke]"
        strokeWidth="3"
      >
        N
      </text>
    </g>
  );
}

// Little ripples on the water
export function Waves({ at }: { at: [number, number][] }) {
  return at.map(([x, y]) => (
    <path
      key={`${x} ${y}`}
      d={`M${x} ${y}q3.5 -3.6 7 0t7 0`}
      fill="none"
      className="stroke-paper"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity=".5"
    />
  ));
}

// Bushes: where they are, and how big
export function Bushes({ at }: { at: [number, number, number][] }) {
  return at.map(([x, y, size]) => (
    <circle
      key={`${x} ${y}`}
      cx={x}
      cy={y}
      r={size}
      className="fill-green"
    />
  ));
}

export function Coordinates({
  lines,
  className,
}: {
  lines: [string, string];
  className: string;
}) {
  return (
    <g
      className={`font-sans font-bold ${className}`}
      fontSize="8"
      letterSpacing="1.2"
      opacity=".8"
    >
      <path d="M16 442h22" strokeWidth="1.2" />
      <g className="stroke-none">
        <text x="16" y="454">
          {lines[0]}
        </text>
        <text x="16" y="465">
          {lines[1]}
        </text>
      </g>
    </g>
  );
}

export type Road = { path: string; width: number; main?: boolean };

// All the dark edges go down first, so the roads join up neatly
export function Roads({ id, roads }: { id: string; roads: Road[] }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {roads.map(({ path, width }) => (
        <path
          key={path}
          d={path}
          className="stroke-ink"
          strokeWidth={width + 3.6}
        />
      ))}
      {roads.map(({ path, width, main }, index) => (
        <path
          key={path}
          id={`${id}-road-${index}`}
          d={path}
          className={main ? "stroke-gold" : "stroke-card"}
          strokeWidth={width}
        />
      ))}
    </g>
  );
}

// A name written along a road
export function RoadName({
  road,
  name,
  along,
  shift,
  size,
}: {
  road: string;
  name: string;
  along: number; // how far along the road, in percent
  shift: number;
  size: number;
}) {
  return (
    <text
      className="fill-ink font-hand font-bold"
      fontSize={size}
      opacity=".85"
      dy={shift}
    >
      <textPath href={`#${road}`} startOffset={`${along}%`} textAnchor="middle">
        {name}
      </textPath>
    </text>
  );
}

export function Railway({ path }: { path: string }) {
  return (
    <g fill="none" className="stroke-ink">
      <path d={path} strokeWidth="2.6" />
      <path d={path} strokeWidth="9" strokeDasharray="1.8 7" />
    </g>
  );
}

// Small measuring marks around the edge of the map
export function EdgeMarks() {
  let path = "";
  for (let x = 34; x < 340; x += 34) path += `M${x} 0v5M${x} 480v-5`;
  for (let y = 48; y < 480; y += 48) path += `M0 ${y}h5M340 ${y}h-5`;
  return (
    <path
      d={path}
      fill="none"
      className="stroke-ink"
      strokeWidth="1.2"
      opacity=".3"
    />
  );
}
