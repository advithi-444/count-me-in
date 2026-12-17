import type { ComponentProps } from "react";

const COLOURS = {
  plain: "border-ink text-ink",
  gold: "border-ink bg-gold text-ink",
  // Hard to read, but it is what design v63 uses. Our teammate decides (PROGRESS.md).
  paleGold: "border-ink bg-gold text-paper",
  rust: "border-ink bg-rust text-paper",
  dark: "border-ink bg-ink text-paper",
  // "I've been here", before and after the tap
  stamp: "border-dashed border-rust text-rust",
  stamped: "border-rust bg-rust text-cream",
};

const SIZES = {
  normal: "px-inner text-button",
  small: "px-2 text-small", // for buttons inside place cards
  square: "w-11 flex-none text-button", // for the arrows on the calendar, and ✕
  call: "px-3.5 text-button", // for "Call" beside a contact
  tiny: "px-3 text-tiny", // for "Remove" on the day postcard
  back: "px-inner text-small", // for the "← Back" button at the top of a page
};

type Look = {
  colour?: keyof typeof COLOURS;
  size?: keyof typeof SIZES;
  full?: boolean; // as wide as the space it sits in
  raised?: boolean; // stands up like an old computer key, and sinks in when pressed
};

// The look on its own, for links that should look like buttons
export function buttonStyle({
  colour = "plain",
  size = "normal",
  full = false,
  raised = false,
}: Look = {}) {
  return `inline-flex min-h-tap cursor-pointer items-center justify-center gap-1.5 rounded-button border-2 font-bold tracking-button whitespace-nowrap uppercase zoomed:text-center zoomed:whitespace-normal ${raised ? "shadow-raised active:shadow-pressed motion-safe:active:translate-0.75" : "motion-safe:active:translate-0.5"} ${raised && colour === "plain" ? "bg-card" : ""} ${COLOURS[colour]} ${SIZES[size]} ${full ? "w-full" : ""}`;
}

export function Button({
  colour,
  size,
  full,
  raised,
  className = "",
  ...rest
}: Look & ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`${buttonStyle({ colour, size, full, raised })} ${className}`}
      {...rest}
    />
  );
}
