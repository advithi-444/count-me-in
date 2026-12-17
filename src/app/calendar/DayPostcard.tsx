"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { removeFromDay } from "@/components/AddToDayButton";
import { Button, buttonStyle } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { buttons, cities, headings, planText } from "@/content/text";
import type { Place } from "@/data";
import { removeStop, useReady, useStored } from "@/lib/storage";
import { SharePanel } from "./SharePanel";

// The day plan for this city, written on a postcard
export function DayPostcard({
  places,
}: {
  places: Pick<Place, "id" | "name">[];
}) {
  const { city, plans } = useStored();
  const ready = useReady();
  const [sharing, setSharing] = useState(false);
  const stops = plans[city].flatMap(
    (id) => places.find((place) => place.id === id) ?? [],
  );

  // A place we no longer list would still use up one of the four stops
  useEffect(() => {
    plans[city]
      .filter((id) => !places.some((place) => place.id === id))
      .forEach((id) => removeStop(city, id));
  }, [city, plans, places]);

  return (
    <section className="mb-section">
      <SectionHeading
        title={headings.plan.title}
        subtitle={headings.plan.subtitle}
      />
      {/* Invisible until the phone has looked up the plan, so a blank postcard never flashes by */}
      <div
        className={`relative writing-lines -rotate-[0.5deg] border-8 border-gold bg-card p-4.5 shadow-hard-rust ${ready ? "" : "invisible"}`}
      >
        <PostageStamp />
        <h3 className="pr-19 zoomed:pt-18 zoomed:pr-0 font-poster text-heading tracking-poster uppercase">
          {planText.title(stops.length)}
        </h3>
        {stops.length > 0 ? (
          <ol>
            {stops.map(({ id, name }, index) => (
              <li
                key={id}
                className="grid grid-cols-[auto_1fr_auto] zoomed:grid-cols-1 zoomed:gap-1 items-center gap-2.5 border-b-2 border-dashed border-ink py-2"
              >
                <b className="font-typewriter text-typed">
                  {planText.times[index]}
                </b>
                <span className="min-w-0 font-hand text-hand leading-[1.1] zoomed:wrap-anywhere">
                  {name}
                </span>
                <Button
                  size="tiny"
                  className="zoomed:justify-self-start"
                  aria-label={`${buttons.remove}: ${name}`}
                  onClick={() => removeFromDay(city, id)}
                >
                  {buttons.remove}
                </Button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="my-2.5 font-hand text-hand-large">{planText.blank}</p>
        )}
        <p className="my-stack inline-block rotate-4 border-4 border-dotted border-rust px-3.5 py-1.5 font-poster text-tile tracking-poster zoomed:px-1.5 zoomed:text-name text-rust uppercase">
          {cities[city]}
        </p>
        <div className="flex flex-col gap-stack">
          <Button
            colour="paleGold"
            full
            aria-expanded={sharing}
            onClick={() => setSharing(!sharing)}
          >
            {sharing ? buttons.closeShare : buttons.shareDay}
          </Button>
          {stops.length === 0 && (
            <Link
              href="/places"
              className={buttonStyle({ colour: "gold", full: true })}
            >
              {buttons.browsePlaces}
            </Link>
          )}
        </div>
        {sharing && (
          <SharePanel city={city} stops={stops.map(({ name }) => name)} />
        )}
      </div>
    </section>
  );
}

// The stamp and the round postmark in the corner. Only decoration, so it is not read aloud.
// It covers part of the first Remove button, as in the design, so taps must go through it.
function PostageStamp() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <span className="absolute top-2 right-2 grid h-15.5 w-13 rotate-3 place-items-center bg-rust text-star text-gold ring-4 ring-card outline-3 -outline-offset-1 outline-card outline-dotted">
        ★
      </span>
      <span className="absolute top-5 right-14 grid size-14 -rotate-14 place-items-center rounded-full border-2 border-double border-ink p-2 text-center text-postmark font-bold tracking-poster opacity-50">
        {planText.postmark}
      </span>
    </div>
  );
}
