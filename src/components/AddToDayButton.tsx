"use client";

import { Button } from "@/components/Button";
import { showToast } from "@/components/Toast";
import { buttons, messages, type City } from "@/content/text";
import { addStop, MAX_STOPS, removeStop, useStored } from "@/lib/storage";

// Adds a place to the day plan and offers Undo. Says so if the day is full.
export function addToDay(city: City, placeId: string, message: string) {
  if (!addStop(city, placeId)) return showToast(messages.dayFull);
  showToast(message, {
    label: buttons.undo,
    onClick: () => removeStop(city, placeId),
  });
}

// Takes a place out of the day plan. Undo puts it back in the same position.
export function removeFromDay(city: City, placeId: string) {
  const position = removeStop(city, placeId);
  showToast(messages.removed, {
    label: buttons.undo,
    onClick: () => addStop(city, placeId, position),
  });
}

// The wide button on a place card
export function AddToDayButton({
  place: { id, name, city },
  className,
}: {
  place: { id: string; name: string; city: City };
  className?: string;
}) {
  const stops = useStored().plans[city];
  const added = stops.includes(id);
  const word = added
    ? buttons.addedUndo
    : stops.length < MAX_STOPS
      ? buttons.addToDay
      : buttons.dayFull;

  return (
    <Button
      size="small"
      colour={added ? "dark" : "gold"}
      aria-label={`${word}: ${name}`}
      className={className}
      onClick={() =>
        added ? removeFromDay(city, id) : addToDay(city, id, messages.added)
      }
    >
      {word}
    </Button>
  );
}
