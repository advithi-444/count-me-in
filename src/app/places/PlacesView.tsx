"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { addToDay } from "@/components/AddToDayButton";
import { Button, buttonStyle } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { FilterBar } from "@/components/FilterBar";
import { MoodPicker } from "@/components/MoodPicker";
import { PlaceCard } from "@/components/PlaceCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import {
  buttons,
  headings,
  messages,
  moods,
  placeText,
  type Mood,
} from "@/content/text";
import type { Area, Category, Place, Tag } from "@/data";
import { useStored } from "@/lib/storage";

type Data = {
  places: Place[];
  areas: Area[];
  categories: Category[];
  tags: Tag[];
};

/*
  The filters live in the link, such as /places?area=mangalore-kadri&category=food,
  so area pages can open this screen with them switched on.
  "from" remembers which area page to go back to after the filters are cleared.
*/
type Filters = { area?: string; category?: string; from?: string };

function setFilters(filters: Filters) {
  const query = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value),
  ).toString();
  window.history.replaceState(null, "", query ? `/places?${query}` : "/places");
}

// Reads the filters from the link
export function PlacesFromLink(data: Data) {
  const params = useSearchParams();

  return (
    <PlacesView
      {...data}
      filters={{
        area: params.get("area") ?? undefined,
        category: params.get("category") ?? undefined,
        from: params.get("from") ?? undefined,
      }}
    />
  );
}

export function PlacesView({
  places,
  areas,
  categories,
  tags,
  filters = {},
}: Data & { filters?: Filters }) {
  const stored = useStored();
  const results = useRef<HTMLDivElement>(null);
  const justChose = useRef(false);

  // Anything in the link that we do not know is ignored
  const area = areas.find(({ id }) => id === filters.area);
  const backTo = area ?? areas.find(({ id }) => id === filters.from);
  const mood = Object.hasOwn(moods, filters.category ?? "")
    ? (filters.category as Mood)
    : undefined;

  const city = backTo?.city ?? stored.city;
  const shown = places.filter(
    (place) =>
      place.city === city &&
      (!area || place.areaId === area.id) &&
      (!mood || place.category === mood),
  );
  const switchedOn = [
    categories.find(({ id }) => id === mood)?.name,
    area?.name,
  ].filter((name) => name !== undefined);

  const clear = () => setFilters({ from: backTo?.id });

  function chooseMood(next?: Mood) {
    justChose.current = next !== undefined;
    setFilters({ area: area?.id, category: next, from: filters.from });
  }

  // After choosing a mood, slide down to the places it found
  useEffect(() => {
    if (!justChose.current) return;
    justChose.current = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    results.current?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }, [mood]);

  // Adds any place in this city that is not in your day yet.
  // It ignores the mood and filters, as in the design.
  function surprise() {
    const pool = places.filter(
      (place) =>
        place.city === city && !stored.plans[city].includes(place.id),
    );
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) addToDay(city, pick.id, messages.addedPlace(pick.name));
  }

  return (
    <>
      {backTo && <ShowCity city={backTo.city} />}
      {switchedOn.length > 0 && (
        <FilterBar filters={switchedOn} onClear={clear} />
      )}
      {backTo && (
        <Link
          href={`/areas/${backTo.id}`}
          className={`${buttonStyle({ size: "back" })} mb-stack`}
        >
          ← {placeText.backTo(backTo.name)}
        </Link>
      )}
      <section className="mb-section">
        <SectionHeading
          title={headings.mood.title}
          subtitle={headings.mood.subtitle}
        />
        <MoodPicker chosen={mood} onChoose={chooseMood} />
      </section>
      <section>
        <SectionHeading
          main
          title={headings.places.title}
          subtitle={headings.places.subtitle}
        />
        <Button colour="gold" className="mb-4.5" onClick={surprise}>
          {buttons.surprise}
        </Button>
        {/* Screen readers read the new number out loud */}
        <div ref={results} role="status" className="scroll-mt-results">
          {mood && (
            <h2 className="mt-stack mb-4.5 font-poster text-heading tracking-poster uppercase">
              {placeText.results(moods[mood], shown.length)}
            </h2>
          )}
        </div>
        {shown.length === 0 && (
          <EmptyState message={messages.noMatches}>
            <Button colour="gold" onClick={clear}>
              {buttons.clearFilters}
            </Button>
            <Link href="/suggest" className={buttonStyle()}>
              {buttons.suggestOne}
            </Link>
          </EmptyState>
        )}
        <ul className="flex flex-col gap-6.5">
          {shown.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              area={areas.find(({ id }) => id === place.areaId)}
              categories={categories}
              tags={tags}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
