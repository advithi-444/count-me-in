import { useSyncExternalStore } from "react";
import { cities, type City } from "@/content/text";

/*
  THE ONE PLACE THAT REMEMBERS THINGS ON THE PHONE
  It survives closing the app. If the phone blocks storage, the app still
  works, but it forgets when you close it.
*/

const KEY = "count-me-in";

type Stored = {
  city: City;
};

const DEFAULTS: Stored = { city: "mangalore" };

let current = DEFAULTS;
let loaded = false;
const listeners = new Set<() => void>();

// Anything missing or damaged falls back to the default
function read(): Stored {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return {
      city: Object.hasOwn(cities, saved?.city) ? saved.city : DEFAULTS.city,
    };
  } catch {
    return DEFAULTS;
  }
}

function getStored() {
  if (!loaded) {
    loaded = true;
    current = read();
  }
  return current;
}

function update(change: Partial<Stored>) {
  current = { ...getStored(), ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Storage is blocked or full. Keep going without saving.
  }
  listeners.forEach((listener) => listener());
}

// Another browser tab changed something, so read it again
function onOtherTab(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  current = read();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onOtherTab);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onOtherTab);
  };
}

// The chosen city, shared by every screen
export function useCity() {
  const city = useSyncExternalStore(
    subscribe,
    () => getStored().city,
    () => DEFAULTS.city,
  );
  return { city, setCity: (next: City) => update({ city: next }) };
}
