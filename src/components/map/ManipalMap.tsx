import { mapNames } from "@/content/text";
import {
  Boat,
  Bushes,
  Compass,
  Coordinates,
  EdgeMarks,
  Gull,
  Palm,
  RoadName,
  Roads,
  Waves,
} from "./drawings";

const BANK = "M-4 54C40 40 76 60 134 50S292 54 346 32";
const LAKE =
  "M148 214C170 204 210 208 214 232C218 256 176 270 154 258C138 248 134 224 148 214Z";

// Copied from the design file. Not to scale.
export function ManipalMap() {
  return (
    <>
      <defs>
        <pattern
          id="lake-ripples"
          width="22"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 6q5.5-5 11 0t11 0"
            fill="none"
            className="stroke-paper"
            strokeWidth="1.5"
            strokeOpacity=".4"
          />
        </pattern>
      </defs>
      <rect width="340" height="480" className="fill-paper" />

      {/* Park near End Point */}
      <path
        d="M64 98C96 84 140 98 136 132C130 160 90 170 66 150C54 134 54 108 64 98Z"
        className="fill-park"
        opacity=".75"
      />

      {/* River */}
      <path
        d={BANK}
        fill="none"
        className="stroke-sand"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path d={`${BANK}L346 -4H-4Z`} className="fill-teal" />
      <path d={BANK} fill="none" className="stroke-ink" strokeWidth="2.6" />

      {/* Lake */}
      <path
        d={LAKE}
        fill="none"
        className="stroke-sand"
        strokeWidth="13"
        strokeLinejoin="round"
      />
      <path d={LAKE} className="fill-teal stroke-ink" strokeWidth="2.6" />
      <path d={LAKE} fill="url(#lake-ripples)" />

      <Roads
        id="manipal"
        roads={[
          {
            path: "M30 60C80 110 110 190 118 260S160 400 200 484",
            width: 10,
            main: true,
          },
          { path: "M-4 168C90 160 200 150 346 192", width: 7 },
          { path: "M-4 332C100 344 200 300 346 332", width: 6 },
          { path: "M222 168C238 210 232 262 250 300", width: 5 },
          {
            path: "M118 52C124 70 128 80 140 100S176 130 196 158",
            width: 5,
          },
          {
            path: "M172 158a24 24 0 1 0 48 0a24 24 0 1 0 -48 0",
            width: 6,
          },
        ]}
      />
      <circle
        cx="196"
        cy="158"
        r="11"
        className="fill-park stroke-ink"
        strokeWidth="2"
      />
      <RoadName
        road="manipal-road-0"
        name={mapNames.udupiRoad}
        along={40}
        shift={3.4}
        size={10.5}
      />
      <RoadName
        road="manipal-road-1"
        name={mapNames.tigerCircleRoad}
        along={16}
        shift={-5.5}
        size={11}
      />
      <text
        x="214"
        y="23"
        fontSize="16"
        className="fill-paper font-hand font-bold"
      >
        {mapNames.swarna}
      </text>

      <Bushes
        at={[
          [84, 128, 3.4],
          [96, 142, 2.6],
          [76, 144, 2.4],
          [140, 276, 3],
          [152, 282, 2.4],
          [208, 268, 2.6],
        ]}
      />
      <Waves
        at={[
          [130, 22],
          [176, 38],
          [312, 24],
          [24, 34],
          [90, 40],
          [236, 38],
          [304, 34],
        ]}
      />
      <Boat x={70} y={24} scale={0.8} tilt={-3} />
      <Coordinates
        lines={mapNames.manipalCoordinates}
        className="fill-ink stroke-ink"
      />
      <Palm x={100} y={190} scale={0.7} />
      <Palm x={300} y={204} scale={0.7} flip />
      <Gull x={110} y={34} scale={0.8} />
      <Gull x={262} y={40} scale={0.7} />
      <Compass x={306} y={92} />
      <EdgeMarks />
    </>
  );
}
