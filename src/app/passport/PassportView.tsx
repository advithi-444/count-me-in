"use client";

import Link from "@/components/Link";
import { BackButton } from "@/components/BackButton";
import { Button, buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { showToast } from "@/components/Toast";
import { buttons, cities, messages, passport } from "@/content/text";
import { useReady, useStored } from "@/lib/storage";
import { PassportBook, type StampPlace } from "./PassportBook";

export function PassportView({ places }: { places: StampPlace[] }) {
  const { city, stamps } = useStored();
  const ready = useReady();
  const here = places.filter((place) => place.city === city);
  const count = here.filter(({ id }) => stamps.includes(id)).length;
  const rank = passport.ranks.find(({ from }) => count >= from)?.name;

  return (
    <>
      <BackButton fallback="/" />
      {/* Invisible until the phone has looked up the stamps, so a wrong number never flashes by */}
      <div className={ready ? "" : "invisible"}>
        <p>
          <b>{cities[city]}</b> · {passport.stamped(count, here.length)}
        </p>
        <p className="mb-3.5 font-hand text-hand-large">{rank}</p>
        <p className="mb-3.5 text-center font-hand text-hand leading-[1.1] text-rust">
          {passport.why}
        </p>
        {ready && <PassportBook places={here} stamps={stamps} />}
      </div>
      <p className="mt-3.5 text-small">{passport.how}</p>
      <Link
        href="/places"
        className={`mt-3.5 ${buttonStyle({ colour: "gold", full: true })}`}
      >
        {buttons.findPlace}
      </Link>
      <Card className="mt-4.5">
        <h2 className="mb-1.5 font-poster text-heading tracking-poster uppercase">
          {passport.keep.title}
        </h2>
        <p className="mb-3">{passport.keep.text}</p>
        <Button
          colour="dark"
          full
          onClick={() => showToast(messages.signUpSoon)}
        >
          {buttons.signUp}
        </Button>
      </Card>
    </>
  );
}
