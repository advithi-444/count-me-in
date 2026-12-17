"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { showToast } from "@/components/Toast";
import { buttons, messages } from "@/content/text";
import { toggleStamp, useStored } from "@/lib/storage";

// Stamps a place in the passport. A second tap takes the stamp off.
export function BeenHereButton({
  place: { id, name },
  cityPlaces,
  className,
}: {
  place: { id: string; name: string };
  cityPlaces: string[]; // the ids of all places in this city, to count the stamps
  className?: string;
}) {
  const { stamps } = useStored();
  const router = useRouter();
  const stamped = stamps.includes(id);
  const word = stamped ? buttons.stampedUndo : buttons.beenHere;

  function tap() {
    toggleStamp(id);
    if (stamped) return showToast(messages.stampRemoved);

    const count = cityPlaces.filter(
      (other) => other === id || stamps.includes(other),
    ).length;
    showToast(messages.stamped(count, cityPlaces.length), {
      label: buttons.viewPassport,
      onClick: () => router.push("/passport"),
    });
  }

  return (
    <Button
      size="small"
      colour={stamped ? "stamped" : "stamp"}
      aria-label={`${word}: ${name}`}
      className={className}
      onClick={tap}
    >
      {word}
    </Button>
  );
}
