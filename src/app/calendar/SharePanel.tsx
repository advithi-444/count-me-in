"use client";

import { useState } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { buttons, cities, shareText, type City } from "@/content/text";
import {
  googleCalendarLink,
  googleMapsLink,
  telegramLink,
  whatsAppLink,
} from "@/lib/links";
import { nextSaturday, useToday } from "@/lib/today";

// The message and the four ways to send it. Nothing is sent from here:
// each button only opens another app with the message filled in, or copies it.
export function SharePanel({ city, stops }: { city: City; stops: string[] }) {
  const today = useToday();
  const message = shareText.message(cities[city], stops);
  // Remembers which message was copied, so a changed plan says "Copy invite" again
  const [copied, setCopied] = useState<{ message: string; worked: boolean }>();
  const result = copied?.message === message ? copied : undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied({ message, worked: true });
    } catch {
      setCopied({ message, worked: false });
    }
  }

  const link = { target: "_blank", rel: "noopener" };
  const look = buttonStyle({ raised: true });

  return (
    <div className="mt-3 grid grid-cols-2 gap-row border-t-2 border-dashed border-ink pt-3">
      <p className="col-span-full font-hand text-note leading-[1.15]">
        {message}
      </p>
      <a {...link} href={whatsAppLink(message)} className={look}>
        {shareText.whatsApp}
      </a>
      <a
        {...link}
        // Telegram always wants a link too, so it gets the map of the first stop
        href={telegramLink(message, googleMapsLink(stops[0] ?? "", city))}
        className={look}
      >
        {shareText.telegram}
      </a>
      {/* The design puts these two side by side, but there they run off the edge of the phone */}
      <Button className="col-span-full" onClick={copy}>
        <span aria-live="polite">
          {!result
            ? buttons.copyInvite
            : result.worked
              ? shareText.copied
              : shareText.copyBlocked}
        </span>
      </Button>
      <a
        {...link}
        href={
          today
            ? googleCalendarLink(
                shareText.calendarTitle(cities[city]),
                nextSaturday(today),
                message,
              )
            : undefined
        }
        className={`${look} col-span-full`}
      >
        {buttons.addToGoogleCalendar}
      </a>
    </div>
  );
}
