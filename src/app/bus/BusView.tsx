"use client";

import { buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { SectionHeading } from "@/components/SectionHeading";
import { busText, headings } from "@/content/text";
import type { BusRoute, EmergencyContact } from "@/data";
import { calendarReminderLink } from "@/lib/links";
import { useCity } from "@/lib/storage";
import { nextReminder, useNow } from "@/lib/today";

const MINUTES_BEFORE = 30;

// The bus routes in this city, then the two main emergency numbers
export function BusView({
  routes,
  helplines,
}: {
  routes: BusRoute[];
  helplines: EmergencyContact[];
}) {
  const { city } = useCity();
  const now = useNow();

  return (
    <>
      <SectionHeading
        main
        title={headings.bus.title}
        subtitle={headings.bus.subtitle}
      />
      <div className="flex flex-col gap-stack">
        {routes
          .filter((route) => route.city === city)
          .map(({ id, name, frequency, lastBus, isSample }) => (
            <Card key={id}>
              <h2 className="mb-1 font-poster text-heading tracking-poster uppercase">
                {name}
              </h2>
              <p>
                {busText.runs(frequency)} · {busText.lastBus} <b>{lastBus}</b>
                {isSample && ` ${busText.sample}`}
              </p>
              <a
                href={
                  now
                    ? calendarReminderLink(
                        busText.reminder(lastBus),
                        nextReminder(lastBus, MINUTES_BEFORE, now),
                      )
                    : undefined
                }
                target="_blank"
                rel="noopener"
                aria-label={`${busText.remind(MINUTES_BEFORE)}: ${name}`}
                className={`mt-3 ${buttonStyle({ colour: "gold", raised: true })}`}
              >
                {busText.remind(MINUTES_BEFORE)}
              </a>
            </Card>
          ))}
        <Card className="border-t-10 border-rust">
          <h2 className="mb-2 font-poster text-heading tracking-poster uppercase">
            {busText.emergency}
          </h2>
          <p className="mb-3">
            {helplines.map(({ name }) => name).join(" · ")}
          </p>
          <div className="flex flex-wrap gap-row">
            {helplines.map(({ number, name }, index) => (
              <a
                key={number}
                href={`tel:${number}`}
                aria-label={`${busText.call(number)}: ${name}`}
                className={`flex-1 ${buttonStyle({ colour: index === 0 ? "rust" : "plain", raised: true })}`}
              >
                {busText.call(number)}
              </a>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
