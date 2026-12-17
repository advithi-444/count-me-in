import { passport } from "@/content/text";

// The drawings, shapes, colours and tilts are copied from the design file.
// A place gets them from its position in the list, as in the design.
const DRAWINGS = [
  // sun over the sea
  "M-20 6q5-7 10 0t10 0 10 0 10 0M-20 14q5-7 10 0t10 0 10 0 10 0M-9-3a9 9 0 0118 0z",
  // house
  "M-14 15V-1L0-15 14-1v16zM-4 15V6a4 4 0 018 0v9M-18 15h36",
  // palm tree
  "M0 16Q3 2-1-8M-1-8q-10-7-16 3M-1-8q-4-12-14-9M-1-8q6-11 15-7M-1-8q11-3 14 8M-12 16h24",
  // hills
  "M-18 14L-5-9 3 4 8-3 18 14zM9-12a4 4 0 10.1 0",
  // fish
  "M-16 2q12-17 26 0-14 17-26 0zM10 2l9-9v18zM-8-1h.1",
  // arch
  "M-13 15V-4a13 13 0 0126 0v19M-6 15V0a6 6 0 0112 0v15M-18 15h36",
];
const SHAPES = [
  <>
    <circle r="38" />
    <circle r="33" strokeDasharray="2 3" />
  </>,
  <path key="arch" d="M-34 39V-10a34 30 0 0168 0v49z" />,
  <>
    <rect x="-37" y="-34" width="74" height="70" rx="9" />
    <rect x="-32" y="-29" width="64" height="60" rx="5" strokeDasharray="4 3" />
  </>,
  <path key="diamond" d="M0-40L37-19V22L0 40-37 22V-19z" />,
];
const INKS = [
  "text-rust",
  "text-stamp-teal",
  "text-stamp-amber",
  "text-stamp-plum",
  "text-stamp-olive",
  "text-stamp-orange",
];
const TILTS = [-7, 5, -3, 8, -5, 3]; // degrees

const LONGEST = 15; // longer names are cut
const WIDE = 9; // longer names are squeezed to fit

// One stamp in the passport. It is faded until someone has been there.
export function Stamp({
  id,
  name,
  position,
  stamped,
}: {
  id: string;
  name: string;
  position: number; // in the city's list of places
  stamped: boolean;
}) {
  const short = name.length > LONGEST ? `${name.slice(0, LONGEST - 1)}…` : name;

  return (
    <svg
      viewBox="-42 -44 84 88"
      role="img"
      aria-label={passport.stamp(name, stamped)}
      data-stamped={stamped ? id : undefined}
      style={{ transform: `rotate(${TILTS[position % TILTS.length]}deg)` }}
      className={`size-full ${INKS[position % INKS.length]} ${stamped ? "" : "opacity-18"}`}
    >
      <g
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-current stroke-[2.2]"
      >
        {SHAPES[(position + (position >> 2)) % SHAPES.length]}
        <path
          transform="translate(0 -6)"
          d={DRAWINGS[position % DRAWINGS.length]}
        />
      </g>
      <text
        y="25"
        textAnchor="middle"
        textLength={short.length > WIDE ? 56 : undefined}
        lengthAdjust="spacingAndGlyphs"
        className="fill-current font-sans text-stamp font-bold uppercase"
      >
        {short}
      </text>
    </svg>
  );
}
