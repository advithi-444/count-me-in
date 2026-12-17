"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { addToDay } from "@/components/AddToDayButton";
import { Button, buttonStyle } from "@/components/Button";
import { Chip, ChipRow } from "@/components/Chip";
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
import type { Area, Category, CategoryId, Place, Tag } from "@/data";
import { isOpenAt, isStay } from "@/lib/places";
import { useStored } from "@/lib/storage";
import { useHour } from "@/lib/today";

type Data = {
  places: Place[];
  areas: Area[];
  categories: Category[];
  tags: Tag[];
};

/*
  The filters live in the link, such as
  /places?area=mangalore-kadri&category=food&tags=open-late,under-200&now=yes
  so area pages can open this screen with them switched on.
  "from" is the area page to go back to.
*/
type FilterName = "area" | "category" | "tags" | "now" | "tonight" | "from";
type Filters = Partial<Record<FilterName, string>>;

const NAMES: FilterName[] = [
  "area",
  "category",
  "tags",
  "now",
  "tonight",
  "from",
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
  const query = new URLSearchParams(
    Object.entries({ ...now, ...makeChanges(now) }).filter(
      ([, value]) => value,
    ),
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
  areas,
  categories,
  tags,
  filters = {},
}: Data & { filters?: Filters }) {
  const stored = useStored();
  const hour = useHour();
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

  const linkCity = (area ?? backTo)?.city;
  const city = linkCity ?? stored.city;
  // Hotels and lodges only show when their own button is on
  const stays = filters.category === "hotels";
  const here = places.filter(
    (place) => place.city === city && isStay(place) === stays,
  );
  const shown = here.filter(
    (place) =>
      (!area || place.areaId === area.id) &&
      (!mood || place.category === mood) &&
      chosenTags.every(({ id }) => place.tags.includes(id)) &&
      (!filters.now || hour === null || isOpenAt(place, hour)) &&
      (!filters.tonight || place.tags.includes("open-late")),
  );
  // Only areas that have something to show
  const areaChips = areas.filter(({ id }) =>
    places.some((place) => place.city === city && place.areaId === id),
  );
  const chosenCategory = stays ? "hotels" : mood;
  const categoryName = (id: CategoryId) =>
    categories.find((category) => category.id === id)?.name ?? id;
  const switchedOn = [
    chosenCategory && categoryName(chosenCategory),
    area?.name,
    ...chosenTags.map(({ name }) => name),
    filters.now && placeText.openNow,
    filters.tonight && placeText.tonight,
  ].filter((name) => name !== undefined);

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
    const pool = places.filter(
      (place) =>
        place.city === city &&
        !isStay(place) &&
        !stored.plans[city].includes(place.id),
    );
    const pick = anyOf(pool);
    if (pick) addToDay(city, pick.id, messages.addedPlace(pick.name));
  }

  return (
    <>
      {linkCity && <ShowCity city={linkCity} />}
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
        <div className="mb-2.5 flex flex-col gap-2.5">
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
            <Chip
              chosen={stays}
              onClick={() =>
                change(() => ({ category: stays ? "" : "hotels" }))
              }
            >
              {categoryName("hotels")}
            </Chip>
            <Button
              colour="gold"
              className="flex-none snap-start"
              onClick={surprise}
            >
              {buttons.surprise}
            </Button>
          </ChipRow>
        </div>
        {/* Screen readers read the new number out loud */}
        <div ref={results} role="status" className="scroll-mt-results">
          {chosenCategory ? (
            <h2 className="mt-stack mb-4.5 font-poster text-heading tracking-poster uppercase">
              {placeText.results(
                mood ? moods[mood] : categoryName(chosenCategory),
                shown.length,
              )}
            </h2>
          ) : (
            switchedOn.length > 0 && (
              <p className="sr-only">{placeText.count(shown.length)}</p>
            )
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
