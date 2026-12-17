"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/Button";

// A filter pill. It turns teal when chosen.
export function Chip({
  chosen,
  onClick,
  children,
}: {
  chosen: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      colour={chosen ? "teal" : "plain"}
      aria-pressed={chosen}
      onClick={onClick}
      className="flex-none"
    >
      {children}
    </Button>
  );
}

// Space kept for an arrow at each end of a row, in pixels
const ARROW_ROOM = 60;

// A row of chips that slides sideways. When there are more chips to see, that
// edge fades out and shows an arrow. Swiping works too.
export function ChipRow({
  label,
  children,
}: {
  label: string; // read aloud by screen readers, not shown
  children: ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ left: false, right: false });

  function look() {
    const el = row.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft < el.scrollWidth - el.clientWidth - 4;
    setMore((old) =>
      old.left === left && old.right === right ? old : { left, right },
    );
  }

  // When the screen opens with a chosen chip out of sight, put it in the middle
  useEffect(() => {
    const el = row.current;
    const chosen = el?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!el || !chosen) return;
    if (chosen.offsetLeft + chosen.offsetWidth > el.clientWidth - ARROW_ROOM) {
      el.scrollLeft =
        chosen.offsetLeft - (el.clientWidth - chosen.offsetWidth) / 2;
    }
  }, []);

  // Runs once now, and again if the row or its chips change
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const watcher = new ResizeObserver(look);
    watcher.observe(el);
    for (const chip of el.children) watcher.observe(chip);
    return () => watcher.disconnect();
  }, [children]);

  // Puts a chip just inside the left or right end of the row, clear of the arrow
  function bring(chip: HTMLElement, end: "left" | "right") {
    const el = row.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left:
        end === "left"
          ? chip.offsetLeft - ARROW_ROOM
          : chip.offsetLeft + chip.offsetWidth - el.clientWidth + ARROW_ROOM,
      behavior: still ? "auto" : "smooth",
    });
  }

  // The chips that are cut off, or hidden, at each end
  function hidden(end: "left" | "right") {
    const el = row.current;
    if (!el) return [];
    const from = el.scrollLeft + ARROW_ROOM;
    const to = el.scrollLeft + el.clientWidth - ARROW_ROOM;
    return ([...el.children] as HTMLElement[]).filter((chip) =>
      end === "left"
        ? chip.offsetLeft < from - 1
        : chip.offsetLeft + chip.offsetWidth > to + 1,
    );
  }

  // The next hidden chip comes to the other end, so no chip is ever skipped
  function slide(side: "left" | "right") {
    const chip = side === "right" ? hidden("right")[0] : hidden("left").at(-1);
    if (chip) bring(chip, side === "right" ? "left" : "right");
  }

  // Moving with the keyboard: keep the chip you are on clear of the arrows
  function onFocus({ target }: FocusEvent<HTMLElement>) {
    if (!target.matches(":focus-visible")) return;
    if (hidden("left").includes(target)) bring(target, "left");
    else if (hidden("right").includes(target)) bring(target, "right");
  }

  return (
    <div className="relative -mx-page">
      <div
        ref={row}
        role="group"
        aria-label={label}
        onScroll={look}
        onFocus={onFocus}
        className={`relative flex gap-row overflow-x-auto px-page py-2 [scrollbar-width:none] ${more.left ? "fade-left" : ""} ${more.right ? "fade-right" : ""}`}
      >
        {children}
      </div>
      {more.left && <Arrow side="left" onClick={() => slide("left")} />}
      {more.right && <Arrow side="right" onClick={() => slide("right")} />}
    </div>
  );
}

// Only for mouse and touch. The keyboard moves through the chips themselves.
function Arrow({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={onClick}
      className={`absolute top-2 grid size-tap cursor-pointer place-items-center rounded-pill bg-ink text-paper motion-safe:active:translate-0.5 ${side === "left" ? "left-1.5" : "right-1.5"}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-6 fill-none stroke-current stroke-3 [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d={side === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}
