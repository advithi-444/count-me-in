"use client";

import Link from "@/components/Link";
import type { ReactNode } from "react";
import { buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { SectionHeading } from "@/components/SectionHeading";
import { buttons, cities, headings, savedText } from "@/content/text";
import type { Place } from "@/data";
import { useReady, useStored } from "@/lib/storage";

// The places someone saved in this city, in the order they saved them
export function SavedView({
  places,
  children,
}: {
  places: Pick<Place, "id" | "city" | "name">[];
  children: ReactNode; // goes between the passport and the last card
}) {
  const { city, saved, plans, stamps } = useStored();
  const ready = useReady();
  const here = places.filter((place) => place.city === city);
  const savedHere = saved.flatMap(
    (id) => here.find((place) => place.id === id) ?? [],
  );
  const stamped = here.filter((place) => stamps.includes(place.id)).length;

  return (
    <>
      <section className="mb-section">
        <SectionHeading
          main
          title={headings.saved.title}
          subtitle={headings.saved.subtitle(cities[city])}
        />
        {/* Invisible until the phone has looked up what is saved, so "Nothing saved yet" never flashes by */}
        <Card className={ready ? "" : "invisible"}>
          {savedHere.length > 0 ? (
            <ul>
              {savedHere.map(({ id, name }) => (
                <li key={id}>
                  <Link
                    href={`/places/${id}`}
                    className="flex min-h-tap items-center font-hand text-hand-large underline decoration-1 underline-offset-4"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>{savedText.empty}</p>
          )}
          <p className="mt-2.5">{savedText.stops(plans[city].length)}</p>
        </Card>
      </section>
      <section className="mb-section">
        <Card>
          <h2 className="mb-1.5 font-poster text-heading tracking-poster uppercase">
            {headings.passport.title}
          </h2>
          <p className="mb-3">
            {savedText.stamped(stamped, here.length, cities[city])}
          </p>
          <Link
            href="/passport"
            className={buttonStyle({ colour: "paleGold", full: true })}
          >
            {buttons.openPassport}
          </Link>
        </Card>
      </section>
      {children}
      <section className="mb-section">
        <Card>
          <h2 className="mb-1.5 font-poster text-heading tracking-poster uppercase">
            {savedText.missing.title}
          </h2>
          <p className="mb-3">{savedText.missing.text}</p>
          <Link
            href="/suggest"
            className={buttonStyle({ colour: "gold", full: true })}
          >
            {headings.suggest.title}
          </Link>
        </Card>
      </section>
    </>
  );
}
