"use client";

import Link from "@/components/Link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { addToDay } from "@/components/AddToDayButton";
import { Button, buttonStyle } from "@/components/Button";
import { Chip, ChipRow } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { FilterBar } from "@/components/FilterBar";
import { Card } from "@/components/Card";
import { MoodPicker } from "@/components/MoodPicker";
import { PlaceCard } from "@/components/PlaceCard";
import { SearchBox } from "@/components/SearchBox";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import {
  buttons,
  cities,
  type City,
  eventTypes,
  headings,
  messages,
  type Mood,
  moods,
  placeText,
  suggestText,
} from "@/content/text";
import type { Area, Category, CityEvent, Place, Tag } from "@/data";
import { isOpenAt } from "@/lib/places";
import { cityNow, useStored } from "@/lib/storage";
import { useHour, useToday } from "@/lib/today";

type Data = {
  places: Place[];
  events: CityEvent[];
  areas: Area[];
  categories: Category[];
  tags: Tag[];
};

/*
  The filters live in the link, such as
  /places?area=mangalore-kadri&category=food&tags=open-late,under-200&now=yes
  so area pages can open this screen with them switched on.
  "from" is the area page to go back to. "city" is added when the link has
  no area, so a friend who opens it sees the same city.
*/
type FilterName =
  | "area"
  | "category"
  | "tags"
  | "now"
  | "tonight"
  | "from"
  | "city";
type Filters = Partial<Record<FilterName, string>>;

const NAMES: FilterName[] = [
  "area",
  "category",
  "tags",
  "now",
  "tonight",
  "from",
  "city",
];

function readFilters(params: URLSearchParams): Filters {
  return Object.fromEntries(
    NAMES.map((name) => [name, params.get(name) ?? undefined]),
  );
}

// Changes some filters and leaves the others alone. It starts from the link
// itself, so two quick taps never undo each other.
function change(makeChanges: (now: Filters) => Filters) {
  const now = readFilters(new URLSearchParams(window.location.search));
  const next: Filters = { ...now, ...makeChanges(now), city: "" };
  // An area already tells us the city
  if (Object.values(next).some(Boolean) && !next.area && !next.from)
    next.city = cityNow();
  const query = new URLSearchParams(
    Object.entries(next).filter(([, value]) => value),
  )
    .toString()
    .replaceAll("%2C", ","); // keeps the link easy to read
  window.history.replaceState(null, "", query ? `/places?${query}` : "/places");
}

const clear = () =>
  change(() => ({
    area: "",
    category: "",
    tags: "",
    now: "",
    tonight: "",
  }));

const toggle = (name: "now" | "tonight") =>
  change((now) => ({ [name]: now[name] ? "" : "yes" }));

const toggleTag = (id: string) =>
  change(({ tags }) => {
    const on = tags?.split(",") ?? [];
    return {
      tags: (on.includes(id) ? on.filter((x) => x !== id) : [...on, id]).join(
        ",",
      ),
    };
  });

// One item picked by luck, or undefined if the list is empty
function anyOf<T>(list: T[]): T | undefined {
  return list[Math.floor(Math.random() * list.length)];
}

// Reads the filters from the link
export function PlacesFromLink(data: Data) {
  return <PlacesView {...data} filters={readFilters(useSearchParams())} />;
}

export function PlacesView({
  places,
  events,
  areas,
  categories,
  tags,
  filters = {},
  loading = false,
}: Data & { filters?: Filters; loading?: boolean }) {
  const stored = useStored();
  const hour = useHour();
  const today = useToday();
  const results = useRef<HTMLDivElement>(null);
  const justChose = useRef(false);

  // Anything in the link that we do not know is ignored
  const area = areas.find(({ id }) => id === filters.area);
  const backTo = areas.find(({ id }) => id === filters.from);
  const tagIds = filters.tags?.split(",") ?? [];
  const chosenTags = tags.filter(({ id }) => tagIds.includes(id));
  const mood = Object.hasOwn(moods, filters.category ?? "")
    ? (filters.category as Mood)
    : undefined;

  const linkCity =
    (area ?? backTo)?.city ??
    (Object.hasOwn(cities, filters.city ?? "")
      ? (filters.city as City)
      : undefined);
  const city = linkCity ?? stored.city;
  const here = places.filter((place) => place.city === city);
  const cityPlaces = here.map(({ id }) => id);
  const areaName = (id: string | null) =>
    areas.find((area) => area.id === id)?.name ?? "";
  const categoryName = (id?: string) =>
    categories.find((category) => category.id === id)?.name;

  // What is typed in the search box. Changing city empties it.
  const [search, setSearch] = useState({ city, text: "" });
  if (search.city !== city) setSearch({ city, text: "" });
  const typed = search.text.trim().toLowerCase();
  const matches = (...words: (string | undefined)[]) =>
    words.join(" ").toLowerCase().includes(typed);

  const shown = here.filter(
    (place) =>
      (!area || place.areaId === area.id) &&
      (!mood || place.category === mood) &&
      chosenTags.every(({ id }) => place.tags.includes(id)) &&
      (!filters.now || hour === null || isOpenAt(place, hour)) &&
      (!filters.tonight || place.tags.includes("open-late")) &&
      matches(place.name, areaName(place.areaId), categoryName(place.category)),
  );
  // Search also finds events that are not over yet. The filters do not change these.
  const eventsFound = typed
    ? events.filter(
        (event) =>
          event.city === city &&
          (!today || event.date >= today) &&
          matches(event.name, eventTypes[event.type], areaName(event.areaId)),
      )
    : [];
  // Only areas that have something to show
  const areaChips = areas.filter(({ id }) =>
    here.some((place) => place.areaId === id),
  );
  const switchedOn = [
    categoryName(mood),
    area?.name,
    ...chosenTags.map(({ name }) => name),
    filters.now && placeText.openNow,
    filters.tonight && placeText.tonight,
    typed ? `“${search.text.trim()}”` : undefined,
  ].filter((name) => name !== undefined);

  function clearAll() {
    clear();
    setSearch({ city, text: "" });
  }

  function chooseMood(next?: Mood) {
    justChose.current = next !== undefined;
    change(() => ({ category: next ?? "" }));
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
    const pool = here.filter(
      (place) => !stored.plans[city].includes(place.id),
    );
    const pick = anyOf(pool);
    if (pick) addToDay(city, pick.id, messages.addedPlace(pick.name));
  }

  return (
    <>
      {linkCity && <ShowCity city={linkCity} />}
      {switchedOn.length > 0 && (
        <FilterBar filters={switchedOn} onClear={clearAll} />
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
      <section className="mb-section">
        <SectionHeading
          main
          title={headings.places.title}
          subtitle={headings.places.subtitle}
        />
        <SearchBox
          label={placeText.search}
          placeholder={placeText.searchHint}
          value={search.text}
          // Words typed before the screen is ready would be lost
          disabled={loading}
          onChange={(text) => setSearch({ city, text })}
        />
        <div className="mt-3 mb-4.5 flex flex-col gap-4.5">
          <ChipRow label={placeText.areaRow}>
            <Chip chosen={!area} onClick={() => change(() => ({ area: "" }))}>
              {placeText.allAreas}
            </Chip>
            {areaChips.map(({ id, name }) => (
              <Chip
                key={id}
                chosen={id === area?.id}
                onClick={() => change(() => ({ area: id }))}
              >
                {name}
              </Chip>
            ))}
          </ChipRow>
          <ChipRow label={placeText.filterRow}>
            {tags.map(({ id, name }) => (
              <Chip
                key={id}
                chosen={tagIds.includes(id)}
                onClick={() => toggleTag(id)}
              >
                {name}
              </Chip>
            ))}
            <Chip chosen={!!filters.now} onClick={() => toggle("now")}>
              {placeText.openNow}
            </Chip>
            <Chip chosen={!!filters.tonight} onClick={() => toggle("tonight")}>
              {placeText.tonight}
            </Chip>
            <Chip onClick={surprise}>{buttons.surprise}</Chip>
          </ChipRow>
        </div>
        {/* Screen readers read the new number out loud */}
        <div ref={results} role="status">
          {mood ? (
            <h2 className="mt-stack mb-4.5 font-poster text-heading tracking-poster uppercase">
              {placeText.results(moods[mood], shown.length)}
            </h2>
          ) : (
            switchedOn.length > 0 && (
              <p className="sr-only">{placeText.count(shown.length)}</p>
            )
          )}
          {eventsFound.length > 0 && (
            <p className="sr-only">{placeText.eventCount(eventsFound.length)}</p>
          )}
        </div>
        {shown.length === 0 && eventsFound.length === 0 && (
          <EmptyState message={messages.noMatches}>
            <Button colour="gold" raised onClick={clearAll}>
              {buttons.clearFilters}
            </Button>
            <Link href="/suggest" className={buttonStyle({ raised: true })}>
              {buttons.suggestOne}
            </Link>
          </EmptyState>
        )}
        <ul className="flex flex-col gap-6.5">
          {shown.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              cityPlaces={cityPlaces}
              area={areas.find(({ id }) => id === place.areaId)}
              categories={categories}
              tags={tags}
            />
          ))}
        </ul>
        {eventsFound.length > 0 && (
          <>
            <h2 className="mt-6.5 mb-2.5 font-poster text-heading tracking-poster uppercase">
              {placeText.eventsFound}
            </h2>
            <ul className="flex flex-col gap-stack">
              {eventsFound.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  areaName={areaName(event.areaId)}
                />
              ))}
            </ul>
          </>
        )}
      </section>
      <Card>
        <h2 className="mb-1.5 font-poster text-heading tracking-poster uppercase">
          {suggestText.missing}
        </h2>
        <p className="mb-3">{suggestText.tellUs}</p>
        <Link
          href="/suggest"
          className={buttonStyle({ colour: "gold", full: true })}
        >
          {headings.suggest.title}
        </Link>
      </Card>
    </>
  );
}
