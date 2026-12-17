"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Place } from "@/data";
import { Stamp } from "./Stamp";

export type StampPlace = Pick<Place, "id" | "name" | "city">;

// The design's timings, in milliseconds
const OPENED = 3600; // the cover is open, so the stamps can start
const BETWEEN = 250;
const SLAM = 450;

// Stamps that have already landed on the page since the app was opened
const landed = new Set<string>();

const PAGE =
  "grid auto-rows-fr grid-cols-2 grid-rows-4 gap-0.5 overflow-hidden border-3 border-passport bg-passport-page px-1.5 py-2";

// The open book, with one stamp for each place in the city.
// The cover opens first, then the new stamps land one after another.
export function PassportBook({
  places,
  stamps,
}: {
  places: StampPlace[];
  stamps: string[];
}) {
  const book = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const city = places[0]?.city;
  const half = Math.ceil(places.length / 2);

  useEffect(() => {
    opened.current = performance.now();
  }, []);

  // New stamps land when the book opens, or at once if it is already open,
  // such as after choosing the other city
  useEffect(() => {
    const wait = Math.max(0, OPENED - (performance.now() - opened.current));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fresh = 0;
    for (const stamp of book.current?.querySelectorAll<SVGElement>(
      "[data-stamped]",
    ) ?? []) {
      const id = stamp.dataset.stamped!;
      if (landed.has(id)) continue;
      landed.add(id);
      if (still) continue;
      const tilt = stamp.style.transform;
      const easing = "cubic-bezier(.5, 0, .8, .6)";
      stamp.animate(
        [
          { opacity: 0, transform: "scale(2.6) rotate(0deg)", easing },
          { opacity: 1, transform: `scale(.9) ${tilt}`, offset: 0.8, easing },
          { opacity: 1, transform: tilt },
        ],
        {
          duration: SLAM,
          delay: wait + fresh * BETWEEN,
          fill: "backwards",
        },
      );
      fresh += 1;
    }
  }, [city, stamps]);

  function page(from: number, to: number) {
    return places.slice(from, to).map(({ id, name }, index) => (
      <li key={id} className="min-h-0">
        <Stamp
          id={id}
          name={name}
          position={from + index}
          stamped={stamps.includes(id)}
        />
      </li>
    ));
  }

  return (
    <div
      ref={book}
      className="relative mx-auto aspect-[992/686] w-full max-w-book perspective-[1600px] in-data-flying:invisible motion-safe:animate-book-slide"
    >
      {/* The left page is the back of the cover, so they turn together */}
      <div className="absolute inset-y-0 left-1/2 z-1 w-1/2 origin-left -rotate-y-180 transform-3d motion-safe:animate-book-open">
        <Image
          src="/passport-cover.jpg"
          alt=""
          width={496}
          height={686}
          sizes="175px"
          loading="eager"
          data-cover
          className="absolute inset-0 size-full rounded-l-[5px] rounded-r-[12px] backface-hidden"
        />
        <ul
          className={`absolute inset-0 rotate-y-180 rounded-l-[12px] shadow-book-left backface-hidden ${PAGE}`}
        >
          {page(0, half)}
        </ul>
      </div>
      <ul
        className={`absolute inset-y-0 left-1/2 w-1/2 rounded-r-[12px] shadow-book-right ${PAGE}`}
      >
        {page(half, places.length)}
      </ul>
    </div>
  );
}
