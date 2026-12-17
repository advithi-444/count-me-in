"use client";

import Link from "next/link";
import { Button, buttonStyle } from "@/components/Button";
import { showToast } from "@/components/Toast";
import { app, buttons, cities, headings, messages, passport } from "@/content/text";
import type { Place } from "@/data";
import { useStored } from "@/lib/storage";

// The drawing is copied from the design file.
function Emblem() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="absolute top-4.5 right-4.5 size-emblem fill-none stroke-gold stroke-[1.4] opacity-90"
    >
      <circle cx="24" cy="24" r="21" />
      <circle cx="24" cy="24" r="18" strokeDasharray="1.5 3" />
      <g className="fill-gold stroke-none">
        <path d="M24 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" />
        <circle cx="24" cy="24" r="2.2" />
      </g>
    </svg>
  );
}

export function PassportCard({
  places,
}: {
  places: Pick<Place, "id" | "city">[];
}) {
  const { city, stamps } = useStored();
  const here = places.filter((place) => place.city === city);
  const stamped = here.filter((place) => stamps.includes(place.id)).length;

  return (
    <div className="relative border-3 border-gold bg-linear-135 from-passport to-passport-dark px-5.5 py-6.5 text-paper shadow-cover outline-2 -outline-offset-10 outline-gold/55">
      <Emblem />
      <p className="mb-2 max-w-3/5 font-typewriter text-mini tracking-passport-line text-gold uppercase opacity-85">
        {app.name} · {passport.document}
      </p>
      <h2 className="mb-0.5 font-poster text-cover tracking-passport text-gold uppercase text-shadow-cover">
        {headings.passport.title}
      </h2>
      <p>{passport.count(cities[city], stamped, here.length)}</p>
      <div className="flex flex-wrap gap-row">
        <Link
          href="/passport"
          className={`${buttonStyle({ colour: "gold", raised: true })} focus-visible:outline-paper`}
        >
          {buttons.openPassport}
        </Link>
        <Button
          raised
          className="focus-visible:outline-paper"
          onClick={() => showToast(messages.signUpSoon)}
        >
          {buttons.signUp}
        </Button>
      </div>
      <p className="mt-3 text-postcard opacity-85">{passport.why}</p>
    </div>
  );
}
