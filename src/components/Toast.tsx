"use client";

import { useSyncExternalStore } from "react";

/*
  SHORT MESSAGES ABOVE THE TAB BAR
  Any screen can call:
    showToast("Added to your day")
    showToast("Added to your day", { label: "Undo", onClick: takeItOut })
  A new message replaces the old one.
*/

type Action = { label: string; onClick: () => void };
type Message = { id: number; text: string; action?: Action };

// The design's timings, in milliseconds
const SHORT = 2200;
const WITH_BUTTON = 4000;

let message: Message | null = null;
let count = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function set(next: Message | null) {
  message = next;
  listeners.forEach((listener) => listener());
}

function startTimer() {
  clearTimeout(timer);
  timer = setTimeout(() => set(null), message?.action ? WITH_BUTTON : SHORT);
}

export function showToast(text: string, action?: Action) {
  count += 1;
  set({ id: count, text, action });
  startTimer();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// AppShell shows this once, so messages work on every screen
export function ToastSpot() {
  const shown = useSyncExternalStore(
    subscribe,
    () => message,
    () => null,
  );

  return (
    <div
      role="status"
      className="pointer-events-none fixed bottom-[calc(var(--spacing-bar)+var(--spacing-toast)+env(safe-area-inset-bottom,0px))] left-1/2 z-40 flex w-full max-w-phone -translate-x-1/2 justify-center"
    >
      {shown && (
        <div
          key={shown.id}
          // Wait while someone is pointing at the message or has the keyboard on it
          onMouseEnter={() => clearTimeout(timer)}
          onMouseLeave={startTimer}
          onFocus={() => clearTimeout(timer)}
          onBlur={startTimer}
          className="pointer-events-auto flex max-w-9/10 items-center gap-2.5 rounded-toast bg-ink px-inner py-2.5 text-center text-toast font-bold text-paper shadow-hard"
        >
          {shown.text}
          {shown.action && (
            <button
              type="button"
              onClick={() => {
                shown.action?.onClick();
                // Keep a new message if the button's own action showed one
                if (message === shown) set(null);
              }}
              className="min-h-toast-button flex-none cursor-pointer rounded-button border-2 border-paper px-2.5 text-tiny tracking-button uppercase focus-visible:outline-gold"
            >
              {shown.action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
