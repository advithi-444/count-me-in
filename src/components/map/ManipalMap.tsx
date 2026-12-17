import { mapNames } from "@/content/text";
import {
  Compass,
  Coordinates,
  EdgeMarks,
  RoadName,
  Roads,
  Shore,
  Trees,
  Waves,
  type Road,
} from "./drawings";
import { manipalTrees } from "./trees";

const BANK = "M-4 54C40 40 76 60 134 50S292 54 346 32";
const LAKE =
  "M148 214C170 204 210 208 214 232C218 256 176 270 154 258C138 248 134 224 148 214Z";

const ROADS: Road[] = [
  {
    path: "M30 60C80 110 110 190 118 260S160 400 200 484",
    width: 10,
    main: true,
  },
  { path: "M-4 168C90 160 200 150 346 192", width: 7 },
  { path: "M-4 332C100 344 200 300 346 332", width: 6 },
  { path: "M222 168C238 210 232 262 250 300", width: 5 },
  { path: "M118 52C124 70 128 80 140 100S176 130 196 158", width: 5 },
  // The roundabout at Tiger Circle
  { path: "M172 158a24 24 0 1 0 48 0a24 24 0 1 0 -48 0", width: 6 },
];

// Copied from design v63. Not to scale.
export function ManipalMap() {
  return (
    <>
      <Shore
        id="manipal"
        line={BANK}
        land={`${BANK}V484H-4Z`}
        beach={24}
        fade="down"
      />

      {/* Manipal Lake */}
      <path
        d={LAKE}
        fill="none"
        className="stroke-map-sand"
        strokeWidth="13"
        strokeLinejoin="round"
      />
      <path
        d={LAKE}
        className="fill-map-shallow stroke-map-line"
        strokeWidth="2.6"
      />
      <path
        d={LAKE}
        className="fill-map-sea"
        transform="translate(176 236) scale(.66) translate(-176 -236)"
      />

      <Roads id="manipal" roads={ROADS} />
      <circle
        cx="196"
        cy="158"
        r="11"
        className="fill-map-park stroke-map-line"
        strokeWidth="2"
      />
      <RoadName
        road="manipal-road-0"
        name={mapNames.udupiRoad}
        along={81}
        shift={3.4}
        size={11}
      />
      <RoadName
        road="manipal-road-1"
        name={mapNames.tigerCircleRoad}
        along={16}
        shift={-5.5}
        size={12}
        beside
      />
      <text
        x="214"
        y="23"
        fontSize="16"
        className="fill-map-foam font-hand font-bold"
      >
        {mapNames.swarna}
      </text>
      <Waves
        at={[
          [130, 16],
          [176, 24],
          [312, 12],
          [24, 20],
          [76, 14],
          [282, 20],
        ]}
      />
      <Coordinates
        y={452}
        lines={mapNames.manipalCoordinates}
        className="fill-map-words stroke-map-words"
      />
      <Trees at={manipalTrees} />
      <Compass x={306} y={92} />
      <EdgeMarks />
    </>
  );
}
