import { mapNames } from "@/content/text";
import {
  Bridges,
  Compass,
  Coordinates,
  EdgeMarks,
  Railway,
  RoadName,
  Roads,
  Shore,
  Trees,
  Waves,
  type Road,
} from "./drawings";
import { mangaloreTrees } from "./trees";

const COAST =
  "M72 -4C86 50 74 96 88 140S104 200 96 246S112 300 104 350S100 430 112 484";
const RIVER = "M84 249C130 272 186 242 232 262S300 272 346 250";

const ROADS: Road[] = [
  {
    path: "M150 -4C150 120 170 220 168 300S190 400 200 484",
    width: 10,
    main: true,
  },
  { path: "M120 -4C126 60 114 120 126 190S136 250 126 330", width: 6 },
  { path: "M126 462C170 452 214 420 252 404S310 380 346 372", width: 7 },
  { path: "M196 352C226 336 246 316 262 300S306 262 346 244", width: 6 },
  { path: "M104 300C150 296 210 308 262 300", width: 5 },
  { path: "M196 352C190 380 186 410 178 446", width: 5 },
];

// Copied from design v63. Not to scale.
export function MangaloreMap() {
  return (
    <>
      <Shore
        id="mangalore"
        line={COAST}
        land={`${COAST}H344V-4Z`}
        beach={30}
        fade="across"
      />

      {/* River */}
      <g fill="none">
        <g clipPath="url(#mangalore-land)">
          <path d={RIVER} className="stroke-map-line" strokeWidth="22" />
        </g>
        <path d={RIVER} className="stroke-map-shallow" strokeWidth="17" />
        <path
          d={RIVER}
          className="stroke-map-sea"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      <Railway path="M318 486C318 430 326 380 324 330S334 230 346 200" />
      <Bridges river={RIVER} roads={[ROADS[0], ROADS[1], ROADS[3]]} />
      <Roads id="mangalore" roads={ROADS} />
      <RoadName
        road="mangalore-road-0"
        name={mapNames.highway}
        along={29}
        shift={3.4}
        size={12}
      />

      <g
        className="stroke-map-outline font-hand font-bold [paint-order:stroke]"
        fontSize="14"
        strokeWidth="4"
        textAnchor="middle"
      >
        <text x="112" y="166" className="fill-map-words">
          {mapNames.nitk}
        </text>
        <text x="212" y="223" className="fill-map-river-name">
          {mapNames.gurupura}
        </text>
      </g>

      {/* The flag on the NITK campus */}
      <g transform="translate(124 118)" className="stroke-map-line">
        <path d="M0 0V-18" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M0 -18L11 -14L0 -9Z"
          className="fill-map-pin"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      <text
        x="26"
        y="250"
        textAnchor="middle"
        fontSize="15"
        className="fill-map-light font-poster"
        letterSpacing="3"
        transform="rotate(-90 26 250)"
      >
        {mapNames.sea}
      </text>
      <Waves
        at={[
          [28, 84],
          [34, 130],
          [30, 390],
          [40, 432],
          [18, 470],
          [20, 44],
          [44, 330],
        ]}
      />
      <Coordinates
        y={436}
        lines={mapNames.mangaloreCoordinates}
        className="fill-map-foam stroke-map-foam"
      />
      <Trees at={mangaloreTrees} />
      <Compass x={304} y={44} />
      <EdgeMarks />
    </>
  );
}
