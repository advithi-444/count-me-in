"use client";

import { Button } from "@/components/Button";
import { HeartButton } from "@/components/HeartButton";
import { showToast } from "@/components/Toast";
import { buttons, cities, messages } from "@/content/text";
import type { CityEvent, Place } from "@/data";
import {
  addContact,
  addStop,
  removeContact,
  removeStop,
  toggleGoing,
  toggleReported,
  toggleSaved,
  toggleStamp,
  useStored,
} from "@/lib/storage";

// TEMPORARY: tries out the phone's memory. Refresh the page and it should all still be here.
export function MemoryDemo({
  places,
  events,
}: {
  places: Place[];
  events: CityEvent[];
}) {
  const { city, saved, plans, stamps, going, reported, contacts } = useStored();
  const plan = plans[city];
  const nameOf = (id: string) => places.find((p) => p.id === id)?.name ?? id;

  function add(id: string) {
    if (!addStop(city, id)) return showToast(messages.dayFull);
    showToast(messages.added, {
      label: buttons.undo,
      onClick: () => removeStop(city, id),
    });
  }

  function remove(id: string) {
    const position = removeStop(city, id);
    showToast(messages.removed, {
      label: buttons.undo,
      onClick: () => addStop(city, id, position),
    });
  }

  return (
    <section className="mt-section" data-testid="memory">
      <h2 className="font-poster text-heading uppercase">Phone memory</h2>
      <p className="mb-stack">
        Change things, then refresh. City: {cities[city]}
      </p>
      <ul className="flex flex-col gap-stack">
        {places
          .filter((place) => place.city === city)
          .slice(0, 6)
          .map(({ id, name }) => (
            <li key={id}>
              <p>{name}</p>
              <div className="flex flex-wrap gap-row">
                <HeartButton
                  name={name}
                  saved={saved.includes(id)}
                  onToggle={() => toggleSaved(id)}
                />
                <Button
                  size="small"
                  colour={plan.includes(id) ? "dark" : "gold"}
                  onClick={() => (plan.includes(id) ? remove(id) : add(id))}
                >
                  {plan.includes(id) ? "Remove stop" : "Add stop"}
                </Button>
                <Button size="small" onClick={() => toggleStamp(id)}>
                  {stamps.includes(id) ? "Stamped" : "Stamp"}
                </Button>
                <Button size="small" onClick={() => toggleReported(id)}>
                  {reported.includes(id) ? "Reported" : "Report"}
                </Button>
              </div>
            </li>
          ))}
      </ul>
      <p className="mt-stack">
        My day: {plan.map(nameOf).join(" → ") || "nothing yet"}
      </p>
      <div className="mt-stack flex flex-wrap gap-row">
        {events
          .filter((event) => event.city === city)
          .map(({ id, name }) => (
            <Button key={id} size="small" onClick={() => toggleGoing(id)}>
              {going.includes(id) ? "Going: " : "Go: "}
              {name}
            </Button>
          ))}
      </div>
      <div className="mt-stack flex flex-wrap items-center gap-row">
        <Button
          size="small"
          onClick={() => {
            const ok = addContact({
              name: `Sample ${contacts.length + 1}`,
              phone: "000 000",
            });
            if (!ok) showToast("You can save up to 5 contacts.");
          }}
        >
          Add contact
        </Button>
        {contacts.map((contact, index) => (
          <Button
            key={index}
            size="small"
            onClick={() => removeContact(index)}
            aria-label={`Remove ${contact.name}`}
          >
            {contact.name} ✕
          </Button>
        ))}
      </div>
    </section>
  );
}
