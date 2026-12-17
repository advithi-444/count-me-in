import { mapKey, type City } from "@/content/text";

const BOX = "size-3.5 rounded-button border-[1.5px]";
const LINE = "h-[7px] w-4.5 rounded-button border-[1.5px]";

const KEY: { id: keyof typeof mapKey; look: string; only?: City }[] = [
  { id: "pin", look: "size-3.5 rounded-full border-[1.5px] bg-map-pin" },
  { id: "water", look: `${BOX} bg-map-sea` },
  { id: "shore", look: `${BOX} bg-map-sand` },
  { id: "trees", look: `${BOX} bg-map-leaf` },
  { id: "mainRoad", look: `${LINE} bg-map-highway` },
  { id: "road", look: `${LINE} bg-map-road` },
  {
    id: "railway",
    look: "map-key-railway h-[7px] w-4.5 border-y-[1.5px]",
    only: "mangalore",
  },
];

// What the colours on the map mean. Only what that city's map shows.
export function MapKey({ city }: { city: City }) {
  return (
    <ul className="mt-2.5 flex flex-wrap justify-center gap-x-3 gap-y-1.5 text-small leading-[1.2] font-bold tracking-typed uppercase">
      {KEY.filter(({ only }) => !only || only === city).map(({ id, look }) => (
        <li key={id} className="flex items-center gap-1.25">
          <span aria-hidden="true" className={`border-ink ${look}`} />
          {mapKey[id]}
        </li>
      ))}
    </ul>
  );
}
