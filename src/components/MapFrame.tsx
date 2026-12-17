"use client";

import type { ReactNode } from "react";
import { cities, mapFrame } from "@/content/text";
import { useCity } from "@/lib/storage";

// The drawings here are copied from the design file.
function PostageStamp() {
  const holes: [number, number][] = [];
  for (let i = 0; i < 8; i++) holes.push([4 + i * 8, 0], [4 + i * 8, 76]);
  for (let i = 0; i < 9; i++) holes.push([0, 6 + i * 8], [64, 6 + i * 8]);

  return (
    <svg
      viewBox="0 0 64 76"
      aria-hidden="true"
      className="h-auto w-stamp flex-none rotate-3 drop-shadow-stamp"
    >
      <rect width="64" height="76" className="fill-rust" />
      <g className="fill-card">
        {holes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.1" />
        ))}
      </g>
      <rect
        x="7"
        y="7"
        width="50"
        height="62"
        className="fill-page stroke-ink"
        strokeWidth="1.5"
      />
      <g className="fill-ink font-sans font-bold" textAnchor="middle">
        <text x="32" y="19" fontSize="7" letterSpacing="1.4">
          {mapFrame.stampCountry}
        </text>
        <text x="32" y="64" fontSize="8">
          {mapFrame.stampPrice}
        </text>
      </g>
      <path
        d="M32 54C30 49 23 46 23 38A9 9 0 1 1 41 38C41 46 34 49 32 54Z"
        className="fill-rust stroke-ink"
        strokeWidth="1.6"
      />
      <circle cx="32" cy="38" r="3.3" className="fill-page" />
    </svg>
  );
}

// The postcard around the map, with the city's name on a tab.
// Anything inside it goes below the map.
export function MapFrame({
  map,
  children,
  className = "",
}: {
  map: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const { city } = useCity();

  return (
    <div className={`relative mt-7.5 border-3 border-ink bg-card px-3.5 pt-4.5 pb-3 shadow-hard-rust ${className}`}>
      <p className="absolute -top-6 left-18 zoomed:left-4 z-4 -rotate-2 border-3 border-ink bg-rust px-3.5 py-0.5 font-poster text-name leading-normal tracking-poster text-paper uppercase">
        {cities[city]}
      </p>
      <div
        aria-hidden="true"
        className="mx-0.5 mt-2 mb-3 flex items-end justify-between gap-2.5"
      >
        <div>
          <p className="inline-block border-b-2 border-rust pb-0.75 text-postcard leading-none font-bold tracking-postcard text-rust uppercase">
            {mapFrame.postcard}
          </p>
          <p className="mt-1.5 -rotate-[1.5deg] font-hand text-hand leading-none">
            {mapFrame.wish}
          </p>
        </div>
        <PostageStamp />
      </div>
      <div className="map-holes rounded-xs bg-ink py-5">{map}</div>
      {children}
    </div>
  );
}
