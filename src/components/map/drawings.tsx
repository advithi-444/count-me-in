// Drawings shared by both maps, copied from design v63.
// x and y say where each one sits on the map, which is 340 wide and 480 tall.
// Their colours change with the time of day. See the map colours in globals.css.
import type { Tree } from "./trees";

type Point = [x: number, y: number];

// One palm leaf: a curved stem with short blades on both sides
function Frond({ turn, size, colour }: { turn: number; size: number; colour: string }) {
  let blades = "";
  for (let i = 2; i <= 9; i++) {
    const along = i / 10;
    const x = (size * along).toFixed(1);
    const y = (
      -7 * Math.sin(Math.PI * along * 0.8) +
      9 * along * along
    ).toFixed(1);
    const blade = 5 * (1 - along * 0.6);
    blades += `M${x} ${y}l${(blade * 0.6).toFixed(1)} ${blade.toFixed(1)}`;
    blades += `M${x} ${y}l${(blade * 0.8).toFixed(1)} ${(-blade * 0.45).toFixed(1)}`;
  }
  return (
    <g transform={`rotate(${turn})`} className={colour}>
      <path d={blades} strokeWidth="1.3" />
      <path d={`M0 0Q${size * 0.55} -10 ${size} 2`} strokeWidth="1.5" />
    </g>
  );
}

function Palm() {
  return (
    <>
      <ellipse
        cx="4"
        rx="9"
        ry="2.2"
        className="fill-map-shade"
        opacity=".22"
      />
      <g className="stroke-map-bark" strokeWidth=".7">
        <path
          d="M-1.8 0C0 -10 0 -18 3 -27L5 -26.5C3 -18 3 -10 1.8 0Z"
          className="fill-map-trunk"
        />
        <path d="M-1.4 -4h3M-.8 -8h2.8M-.3 -12h2.7M0 -16h2.8M.8 -20h2.8M1.6 -23.5h2.8" />
      </g>
      <g transform="translate(4 -27)">
        <g fill="none" strokeLinecap="round">
          <Frond turn={-165} size={14} colour="stroke-map-leaf-dark" />
          <Frond turn={-20} size={15} colour="stroke-map-leaf-dark" />
          <Frond turn={-95} size={12} colour="stroke-map-palm-dark" />
          <Frond turn={-135} size={15} colour="stroke-map-palm" />
          <Frond turn={-52} size={15} colour="stroke-map-palm" />
          <Frond turn={172} size={13} colour="stroke-map-palm-light" />
          <Frond turn={12} size={13} colour="stroke-map-palm-light" />
        </g>
        <circle cx="-1.6" cy="1.8" r="1.8" className="fill-map-coconut" />
        <circle cx="1.8" cy="2" r="1.8" className="fill-map-coconut-light" />
      </g>
    </>
  );
}

// The leaves of a broad tree, from the dark back to the light front: x, y, size
const LEAVES: [colour: string, circles: [number, number, number][]][] = [
  [
    "fill-map-leaf-dark",
    [
      [-5, -11, 5.2],
      [5, -11, 5.2],
      [0, -10, 5.6],
      [-3, -17, 5.6],
      [4, -17, 5],
    ],
  ],
  [
    "fill-map-leaf",
    [
      [-5.4, -13, 4.2],
      [3.6, -13.4, 4.4],
      [-1.6, -18, 5],
    ],
  ],
  [
    "fill-map-leaf-light",
    [
      [-4, -19, 2.8],
      [0, -21, 2.4],
      [-7, -14, 2],
      [2, -15, 2.2],
    ],
  ],
  [
    "fill-map-leaf-bright",
    [
      [-4.4, -20.4, 1.2],
      [-1, -22, 1],
      [-7.4, -15, 0.9],
      [1.4, -16, 0.9],
    ],
  ],
];

function BroadTree() {
  return (
    <>
      <ellipse
        cx="3"
        rx="9"
        ry="2.6"
        className="fill-map-shade"
        opacity=".22"
      />
      <path
        d="M-1.6 0L-.9 -7L-4 -11M.9 -7L4 -11M1.6 0L.9 -9"
        fill="none"
        className="stroke-map-branch"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {LEAVES.map(([colour, circles]) => (
        <g key={colour} className={colour}>
          {circles.map(([x, y, r]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      ))}
    </>
  );
}

// Each kind of tree is drawn once and then reused
export function Trees({ at }: { at: Tree[] }) {
  return (
    <>
      <defs>
        <g id="map-palm">
          <Palm />
        </g>
        <g id="map-tree">
          <BroadTree />
        </g>
      </defs>
      <g className="map-trees">
        {at.map(([x, y, size, palm]) => (
          <use
            key={`${x} ${y}`}
            href={palm ? "#map-palm" : "#map-tree"}
            transform={`translate(${x} ${y}) scale(${size})`}
          />
        ))}
      </g>
    </>
  );
}

// The sea, the shallow water, the beach, and the land fading into green
export function Shore({
  id,
  line,
  land,
  beach,
  fade,
}: {
  id: string;
  line: string; // where the water meets the land
  land: string; // the whole shape of the land
  beach: number; // how wide the sand is
  fade: "across" | "down";
}) {
  const ground = `url(#${id}-ground)`;

  return (
    <>
      <defs>
        <linearGradient
          id={`${id}-ground`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={fade === "across" ? 340 : 0}
          y2={fade === "across" ? 0 : 480}
        >
          <stop offset=".2" className="[stop-color:var(--color-map-land)]" />
          <stop offset="1" className="[stop-color:var(--color-map-land-far)]" />
        </linearGradient>
        <clipPath id={`${id}-land`}>
          <path d={land} />
        </clipPath>
      </defs>
      <rect width="340" height="480" className="fill-map-sea" />
      <g fill="none">
        <path
          d={line}
          className="stroke-map-foam"
          strokeOpacity=".35"
          strokeWidth="52"
        />
        <path d={line} className="stroke-map-sea" strokeWidth="49" />
        <path d={line} className="stroke-map-shallow" strokeWidth="32" />
      </g>
      <path d={land} fill={ground} />
      <g clipPath={`url(#${id}-land)`} fill="none">
        <path d={line} className="stroke-map-sand" strokeWidth={beach} />
        <path
          d={line}
          className="stroke-map-line"
          strokeOpacity=".35"
          strokeWidth={beach - 7}
          strokeDasharray=".1 7"
          strokeLinecap="round"
        />
        <path d={line} stroke={ground} strokeWidth={beach - 12} />
      </g>
      <path
        d={line}
        fill="none"
        className="stroke-map-line"
        strokeWidth="2.8"
      />
    </>
  );
}

export function Compass({ x, y }: { x: number; y: number }) {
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
        className="fill-ink stroke-page font-hand font-bold [paint-order:stroke]"
        strokeWidth="3"
      >
        N
      </text>
    </g>
  );
}

// Little ripples on the water
export function Waves({ at }: { at: Point[] }) {
  return at.map(([x, y]) => (
    <path
      key={`${x} ${y}`}
      d={`M${x} ${y}q3.5 -3.6 7 0t7 0`}
      fill="none"
      className="stroke-map-foam"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity=".5"
    />
  ));
}

export function Coordinates({
  y,
  lines,
  className,
}: {
  y: number;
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
      <path d={`M16 ${y - 10}h22`} strokeWidth="1.2" />
      <g className="stroke-none">
        <text x="16" y={y + 2}>
          {lines[0]}
        </text>
        <text x="16" y={y + 13}>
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
          className={main ? "stroke-map-highway" : "stroke-map-road"}
          strokeWidth={width}
        />
      ))}
    </g>
  );
}

// Bridges: a wider band under the road, only where the road is over the river
export function Bridges({ river, roads }: { river: string; roads: Road[] }) {
  return (
    <>
      <mask
        id="map-river"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="340"
        height="480"
      >
        <path d={river} fill="none" stroke="white" strokeWidth="29" />
      </mask>
      <g mask="url(#map-river)" fill="none">
        {roads.map(({ path, width }) => (
          <g key={path}>
            <path
              d={path}
              className="stroke-map-line"
              strokeWidth={width + 11}
            />
            <path
              d={path}
              className="stroke-map-bridge"
              strokeWidth={width + 7}
            />
          </g>
        ))}
      </g>
    </>
  );
}

// A name written along a road
export function RoadName({
  road,
  name,
  along,
  shift,
  size,
  beside = false,
}: {
  road: string;
  name: string;
  along: number; // how far along the road, in percent
  shift: number;
  size: number;
  beside?: boolean; // on the land next to the road, so it turns light at night
}) {
  return (
    <text
      className={`font-hand font-bold ${beside ? "fill-map-road-name" : "fill-ink/85"}`}
      fontSize={size}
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
