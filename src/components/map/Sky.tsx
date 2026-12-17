import type { City } from "@/content/text";
import type { DayPart } from "@/lib/today";
import { mangaloreTrees, manipalTrees } from "./trees";

// The light on each map, copied from design v63. The sun or moon sits over the water.
const CITIES = {
  mangalore: {
    x: 38,
    y: 64,
    sunriseY: 190,
    sunset: { size: 20, streaks: 11, width: 38, below: 27 },
    moon: { size: 19, streaks: 12, width: 40 },
    stars: [
      [14, 26],
      [62, 22],
      [18, 120],
      [58, 170],
      [22, 352],
      [48, 392],
      [30, 462],
      [66, 330],
    ],
    lamps: [
      [160, 60],
      [167, 200],
      [174, 412],
      [131, 200],
      [290, 372],
      [206, 352],
      [296, 262],
    ],
    trees: mangaloreTrees,
  },
  manipal: {
    x: 52,
    y: 26,
    sunriseY: 240,
    sunset: { size: 17, streaks: 4, width: 44, below: 21 },
    moon: { size: 16, streaks: 4, width: 46 },
    stars: [
      [14, 12],
      [108, 22],
      [150, 38],
      [196, 12],
      [292, 30],
      [324, 14],
    ],
    lamps: [
      [78, 112],
      [126, 330],
      [176, 440],
      [90, 163],
      [300, 184],
      [70, 338],
      [292, 324],
    ],
    trees: manipalTrees,
  },
};

const TWINKLE = "motion-safe:animate-twinkle";
const wait = (seconds: number) => ({
  animationDelay: `${seconds.toFixed(2)}s`,
});

// A soft colour over the whole map, strongest at one side
function Wash({ from, colour }: { from: "left" | "right"; colour: string }) {
  return (
    <>
      <linearGradient
        id="map-wash"
        x1={from === "left" ? 0 : 1}
        x2={from === "left" ? 1 : 0}
        y1="0"
        y2="0"
      >
        <stop className={colour} stopOpacity=".16" />
        <stop offset=".75" className={colour} stopOpacity="0" />
      </linearGradient>
      <rect width="340" height="480" fill="url(#map-wash)" />
    </>
  );
}

// The low sun or the moon, with a glow around it
function Orb({
  x,
  y,
  size,
  colour,
  glow,
}: {
  x: number;
  y: number;
  size: number;
  colour: string;
  glow: string;
}) {
  return (
    <>
      <radialGradient id="map-glow">
        <stop offset=".25" className={glow} stopOpacity=".85" />
        <stop offset="1" className={glow} stopOpacity="0" />
      </radialGradient>
      <circle
        cx={x}
        cy={y}
        r={size * 3.4}
        fill="url(#map-glow)"
        className="motion-safe:animate-glow"
      />
      <circle cx={x} cy={y} r={size} className={colour} />
    </>
  );
}

// Broken streaks of light on the water
function Shimmer({
  x,
  y,
  streaks,
  width,
  colour,
}: {
  x: number;
  y: number;
  streaks: number;
  width: number;
  colour: string;
}) {
  return Array.from({ length: streaks }, (_, i) => {
    const length = width * (1 - i / (streaks + 2)) * (i % 2 ? 0.65 : 1);
    const left = x + [-3, 3, 0][i % 3] - length / 2;
    return (
      <path
        key={i}
        d={`M${left} ${y + i * 7}h${length}`}
        className={`${TWINKLE} ${colour}`}
        style={wait(i * 0.23)}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    );
  });
}

export function Sky({ city, time }: { city: City; time: DayPart }) {
  const { x, y, sunriseY, sunset, moon, stars, lamps, trees } = CITIES[city];

  if (time === "sunrise") {
    return (
      <g className="pointer-events-none">
        <Wash
          from="right"
          colour="[stop-color:var(--color-map-sunrise-wash)]"
        />
        {[58, 42].map((r) => (
          <circle
            key={r}
            cx="340"
            cy={sunriseY}
            r={r}
            className="fill-map-sunrise-glow"
            opacity=".16"
          />
        ))}
        <circle
          cx="340"
          cy={sunriseY}
          r="25"
          className="fill-map-sunrise-sun"
          opacity=".85"
        />
      </g>
    );
  }

  if (time === "sunset") {
    return (
      <g className="pointer-events-none">
        <Wash from="left" colour="[stop-color:var(--color-map-sunset-wash)]" />
        <Orb
          x={x}
          y={y}
          size={sunset.size}
          colour="fill-map-sunset-sun"
          glow="[stop-color:var(--color-map-sunset-glow)]"
        />
        <Shimmer
          x={x}
          y={y + sunset.below}
          streaks={sunset.streaks}
          width={sunset.width}
          colour="stroke-map-sunset-glow"
        />
      </g>
    );
  }

  return (
    <g className="pointer-events-none">
      <Orb
        x={x}
        y={y}
        size={moon.size}
        colour="fill-map-moon"
        glow="[stop-color:var(--color-map-moon-glow)]"
      />
      <g className="fill-map-crater" opacity=".7">
        <circle cx={x - 6} cy={y - 5} r={moon.size * 0.22} />
        <circle cx={x + 6} cy={y + 3} r={moon.size * 0.28} />
        <circle cx={x - 3} cy={y + 8} r={moon.size * 0.13} />
      </g>
      <Shimmer
        x={x}
        y={y + moon.size + 8}
        streaks={moon.streaks}
        width={moon.width}
        colour="stroke-map-moon"
      />
      {stars.map(([sx, sy], i) => {
        const r = i % 2 ? 2.8 : 4;
        return (
          <path
            key={`${sx} ${sy}`}
            d={`M${sx} ${sy - r}Q${sx} ${sy} ${sx + r} ${sy}Q${sx} ${sy} ${sx} ${sy + r}Q${sx} ${sy} ${sx - r} ${sy}Q${sx} ${sy} ${sx} ${sy - r}Z`}
            className={`${TWINKLE} fill-map-star`}
            style={wait(((sx + sy) % 17) / 10)}
          />
        );
      })}
      {/* Moonlight on Manipal Lake */}
      {city === "manipal" && (
        <Shimmer
          x={176}
          y={240}
          streaks={4}
          width={30}
          colour="stroke-map-moon"
        />
      )}
      {/* Street lamps */}
      {lamps.map(([lx, ly]) => (
        <g key={`${lx} ${ly}`}>
          <circle
            cx={lx}
            cy={ly}
            r="7"
            className="fill-map-lamp-glow"
            opacity=".3"
          />
          <circle cx={lx} cy={ly} r="2.4" className="fill-map-lamp" />
        </g>
      ))}
      {/* Fireflies, beside every third tree */}
      {trees
        .filter((_, i) => i % 3 === 0)
        .map(([tx, ty], i) => (
          <g key={`${tx} ${ty}`} className={TWINKLE} style={wait(i * 0.4)}>
            <circle
              cx={tx + 9}
              cy={ty - 20}
              r="4"
              className="fill-map-firefly-glow"
              opacity=".3"
            />
            <circle
              cx={tx + 9}
              cy={ty - 20}
              r="1.4"
              className="fill-map-firefly"
            />
          </g>
        ))}
    </g>
  );
}
