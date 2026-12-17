import Link from "next/link";
import { areaText } from "@/content/text";
import type { Category, CategoryId, Place } from "@/data";

// The four moods, in the design's order and colours, then hotels and lodges (our addition).
// Events and workshops are left out of area pages, as in the design.
const TILES: { id: CategoryId; look: string }[] = [
  { id: "dessert", look: "bg-green text-paper" },
  { id: "food", look: "bg-gold text-ink" },
  { id: "party", look: "bg-pink text-ink" },
  { id: "outdoors", look: "bg-ink text-paper" },
  { id: "hotels", look: "bg-teal text-paper" },
];

const TILTS = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-2", "-rotate-1"];

// The tiles an area needs: only the categories that have places in it
export function tilesFor(places: Place[], categories: Category[]) {
  return TILES.map(({ id, look }) => ({
    id,
    look,
    name: categories.find((category) => category.id === id)?.name ?? id,
    count: places.filter((place) => place.category === id).length,
  })).filter(({ count }) => count > 0);
}

// Ticket-shaped tiles. Each one opens Places with its area and category in the link.
export function CategoryTiles({
  areaId,
  tiles,
}: {
  areaId: string;
  tiles: ReturnType<typeof tilesFor>;
}) {
  // Hotels and lodges is a long name, so its tile is always full width.
  // The last mood is too, if it would be alone in its row.
  const moodCount = tiles.filter(({ id }) => id !== "hotels").length;
  const isWide = (id: CategoryId, i: number) =>
    id === "hotels" || (i === moodCount - 1 && i % 2 === 0);

  return (
    <div className="grid grid-cols-2 gap-tile-gap-small roomy:gap-tile-gap">
      {tiles.map(({ id, look, name, count }, i) => (
        <Link
          key={id}
          href={`/places?area=${areaId}&category=${id}&from=${areaId}`}
          className={`flex min-h-tile min-w-0 items-center justify-center gap-1.5 border-x-7 border-dotted border-paper px-1.5 text-center font-poster text-tile-small tracking-poster uppercase shadow-hard roomy:border-x-9 roomy:text-tile ${look} ${TILTS[i]} ${isWide(id, i) ? "col-span-full" : ""}`}
        >
          {name}
          <span className="mt-0.5 font-sans text-tiny font-bold">
            {areaText.listings(count)}
          </span>
        </Link>
      ))}
    </div>
  );
}
