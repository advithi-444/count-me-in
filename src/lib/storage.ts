import { useSyncExternalStore } from "react";
import { cities, type City } from "@/content/text";

/*
  THE ONE PLACE THAT REMEMBERS THINGS ON THE PHONE
  It survives closing the app. If the phone blocks storage, the app still
  works, but it forgets when you close it. Nothing here is sent anywhere.

  Screens read with useStored(), and change things with the functions below it.
*/

const KEY = "count-me-in";

export const MAX_STOPS = 4;
export const MAX_CONTACTS = 5;

export type Contact = { name: string; phone: string };

// Places and events are remembered by their id, such as "manipal-end-point"
type Stored = {
  city: City;
  saved: string[];
  plans: Record<City, string[]>; // the day plan for each city, in order
  stamps: string[];
  going: string[];
  reported: string[];
  contacts: Contact[];
};

const DEFAULTS: Stored = {
  city: "mangalore",
  saved: [],
  plans: { mangalore: [], manipal: [] },
  stamps: [],
  going: [],
  reported: [],
  contacts: [],
};

// ---------- Reading, with each part checked on its own ----------

function cleanIds(value: unknown, max = Infinity): string[] {
  if (!Array.isArray(value)) return [];
  const ids = value.filter((id) => typeof id === "string" && id !== "");
  return [...new Set(ids)].slice(0, max);
}

function isContact(value: unknown): value is Contact {
  const contact = value as Partial<Contact> | null;
  return (
    typeof contact?.name === "string" &&
    typeof contact.phone === "string" &&
    isValidContact(contact as Contact)
  );
}

function cleanContacts(value: unknown): Contact[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(isContact)
    .map(({ name, phone }) => ({ name, phone }))
    .slice(0, MAX_CONTACTS);
}

function read(): Stored {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
    return {
      city: Object.hasOwn(cities, data.city) ? data.city : DEFAULTS.city,
      saved: cleanIds(data.saved),
      plans: {
        mangalore: cleanIds(data.plans?.mangalore, MAX_STOPS),
        manipal: cleanIds(data.plans?.manipal, MAX_STOPS),
      },
      stamps: cleanIds(data.stamps),
      going: cleanIds(data.going),
      reported: cleanIds(data.reported),
      contacts: cleanContacts(data.contacts),
    };
  } catch {
    return DEFAULTS;
  }
}

// ---------- Keeping every screen in step ----------

let current = DEFAULTS;
let loaded = false;
const listeners = new Set<() => void>();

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

// Everything the phone remembers. The screen updates when any of it changes.
export function useStored() {
  return useSyncExternalStore(subscribe, getStored, () => DEFAULTS);
}

// False until the page has loaded on the phone, when what it remembers is known
export function useReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

// ---------- City ----------

export function setCity(city: City) {
  update({ city });
}

// The city right now, for code that runs when someone taps. Screens use useCity().
export const cityNow = () => getStored().city;

export function useCity() {
  return { city: useStored().city, setCity };
}

// ---------- Simple lists: in if it was out, out if it was in ----------

function toggle(list: "saved" | "stamps" | "going" | "reported", id: string) {
  const ids = getStored()[list];
  update({
    [list]: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
  });
}

export const toggleSaved = (placeId: string) => toggle("saved", placeId);
export const toggleStamp = (placeId: string) => toggle("stamps", placeId);
export const toggleGoing = (eventId: string) => toggle("going", eventId);
export const toggleReported = (placeId: string) => toggle("reported", placeId);

// ---------- Day plan ----------

function setPlan(city: City, stops: string[]) {
  update({ plans: { ...getStored().plans, [city]: stops } });
}

// Returns false if the day is already full.
// For Undo, pass the position that removeStop gave back.
export function addStop(city: City, placeId: string, position?: number) {
  const stops = getStored().plans[city];
  if (stops.includes(placeId)) return true;
  if (stops.length >= MAX_STOPS) return false;
  setPlan(city, stops.toSpliced(position ?? stops.length, 0, placeId));
  return true;
}

// Returns the position the stop was in
export function removeStop(city: City, placeId: string) {
  const stops = getStored().plans[city];
  const position = stops.indexOf(placeId);
  if (position >= 0) setPlan(city, stops.toSpliced(position, 1));
  return position;
}

// ---------- My emergency contacts ----------

// The design's rule: a name, and a phone number with at least 3 digits
export function isValidContact({ name, phone }: Contact) {
  return (
    name.trim() !== "" &&
    /^\+?[\d\s()-]+$/.test(phone.trim()) &&
    phone.replace(/\D/g, "").length >= 3
  );
}

// Returns false if it is not valid, or there are already 5.
// For Undo, pass the position it had.
export function addContact(contact: Contact, position?: number) {
  const { contacts } = getStored();
  if (!isValidContact(contact) || contacts.length >= MAX_CONTACTS) return false;
  const clean = { name: contact.name.trim(), phone: contact.phone.trim() };
  update({
    contacts: contacts.toSpliced(position ?? contacts.length, 0, clean),
  });
  return true;
}

export function removeContact(index: number) {
  update({ contacts: getStored().contacts.toSpliced(index, 1) });
}
