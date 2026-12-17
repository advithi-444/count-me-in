"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useRef } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { showToast } from "@/components/Toast";
import { buttons, headings, messages, passport } from "@/content/text";
import type { Place } from "@/data";
import { flyCover } from "@/lib/flyCover";
import { useStored } from "@/lib/storage";

// The leather passport on Home. Tap the cover to open the passport page.
export function PassportCard({
  places,
}: {
  places: Pick<Place, "id" | "city">[];
}) {
  const { city, stamps } = useStored();
  const cover = useRef<HTMLImageElement>(null);
  const here = places.filter((place) => place.city === city);
  const stamped = here.filter((place) => stamps.includes(place.id)).length;

  function fly() {
    if (cover.current) flyCover(cover.current);
  }

  return (
    <div className="text-center">
      {/* For screen readers: the design shows no heading here */}
      <h2 className="sr-only">{headings.passport.title}</h2>
      <p className="mb-3.5 font-hand text-hand leading-[1.1] text-rust">
        {passport.why}
      </p>
      <Link
        href="/passport"
        onNavigate={fly}
        aria-label={buttons.openPassport}
        className="mx-auto block w-passport motion-safe:active:translate-0.5"
      >
        <Image
          ref={cover}
          src="/passport-cover.jpg"
          alt=""
          width={496}
          height={686}
          sizes="175px"
          className="h-auto w-full rounded-l-[5px] rounded-r-[12px] drop-shadow-cover"
        />
      </Link>
      <p className="mt-3.5">{passport.count(stamped, here.length)}</p>
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-row">
        <Link
          href="/passport"
          onNavigate={fly}
          className={buttonStyle({ colour: "gold", raised: true })}
        >
          {buttons.openPassport}
        </Link>
        <Button raised onClick={() => showToast(messages.signUpSoon)}>
          {buttons.signUp}
        </Button>
      </div>
    </div>
  );
}
