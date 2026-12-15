import { mapNames } from "@/content/text";
import {
  Boat,
  Bushes,
  Compass,
  Coordinates,
  EdgeMarks,
  Gull,
  Palm,
  Railway,
  RoadName,
  Roads,
  Waves,
} from "./drawings";

const COAST =
  "M72 -4C86 50 74 96 88 140S104 200 96 246S112 300 104 350S100 430 112 484";
const RIVER = "M92 248C140 270 186 242 232 262S300 272 346 250";

// Copied from the design file. Not to scale.
export function MangaloreMap() {
  return (
    <>
      <rect width="340" height="480" className="fill-paper" />

      {/* Beach and sea */}
      <path
        d={COAST}
        fill="none"
        className="stroke-sand"
        strokeWidth="28"
        strokeLinecap="round"
      />
      <path d={`${COAST}H0V-4Z`} className="fill-teal" />
      <path d={COAST} fill="none" className="stroke-ink" strokeWidth="2.6" />

      {/* River */}
      <g fill="none" strokeLinecap="round">
        <path d={RIVER} className="stroke-sand" strokeWidth="24" />
        <path d={RIVER} className="stroke-ink" strokeWidth="19.5" />
        <path d={RIVER} className="stroke-teal" strokeWidth="15" />
      </g>

      {/* Parks */}
      <g className="fill-park stroke-ink" strokeWidth="2.2">
        <path d="M274 320C290 306 318 312 320 332C322 352 298 360 282 352C266 344 260 330 274 320Z" />
        <path d="M99 118H126V152H99Z" transform="rotate(-4 112 135)" />
      </g>

      <Railway path="M318 486C318 430 326 380 324 330S334 230 346 200" />
      <Roads
        id="mangalore"
        roads={[
          {
            path: "M150 -4C150 120 170 220 168 300S190 400 200 484",
            width: 10,
            main: true,
          },
          { path: "M120 -4C126 60 114 120 126 190S136 250 126 330", width: 6 },
          {
            path: "M126 462C170 452 214 420 252 404S310 380 346 372",
            width: 7,
          },
          { path: "M196 352C226 336 246 316 262 300S306 262 346 244", width: 6 },
          { path: "M104 300C150 296 210 308 262 300", width: 5 },
          { path: "M196 352C190 380 186 410 178 446", width: 5 },
        ]}
      />
      <RoadName
        road="mangalore-road-0"
        name={mapNames.highway}
        along={83}
        shift={3.4}
        size={11}
      />

      {/* The NITK campus and its flag */}
      <text
        x="112"
        y="164"
        textAnchor="middle"
        fontSize="14"
        className="fill-ink stroke-paper font-hand font-bold [paint-order:stroke]"
        strokeWidth="4"
      >
        {mapNames.nitk}
      </text>
      <g transform="translate(124 118)" className="stroke-ink">
        <path d="M0 0V-18" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M0 -18L11 -14L0 -9Z"
          className="fill-rust"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      <text
        x="178"
        y="257"
        fontSize="11.5"
        className="fill-paper font-hand font-bold"
        opacity=".95"
        transform="rotate(-3 178 257)"
      >
        {mapNames.gurupura}
      </text>
      <text
        x="26"
        y="250"
        textAnchor="middle"
        fontSize="15"
        className="fill-paper font-poster"
        letterSpacing="3"
        transform="rotate(-90 26 250)"
        opacity=".92"
      >
        {mapNames.sea}
      </text>

      <Bushes
        at={[
          [292, 330, 3.4],
          [303, 337, 2.6],
          [283, 343, 2.4],
          [108, 140, 2.8],
          [118, 132, 2.3],
        ]}
      />
      <Waves
        at={[
          [40, 84],
          [64, 128],
          [30, 390],
          [56, 432],
          [18, 470],
          [34, 60],
          [58, 300],
          [70, 470],
          [22, 200],
        ]}
      />
      <Boat x={46} y={362} scale={0.8} tilt={4} />
      <Coordinates
        lines={mapNames.mangaloreCoordinates}
        className="fill-paper stroke-paper"
      />
      <Palm x={112} y={234} scale={0.7} />
      <Palm x={118} y={398} scale={0.7} flip />
      <Gull x={58} y={104} scale={0.8} />
      <Gull x={62} y={236} scale={0.7} />
      <Gull x={44} y={336} scale={0.75} />
      <Compass x={304} y={44} />
      <EdgeMarks />
    </>
  );
}
