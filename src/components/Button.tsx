import type { ComponentProps } from "react";

const COLOURS = {
  plain: "bg-transparent text-ink",
  gold: "bg-gold text-ink",
  teal: "bg-teal text-paper",
  rust: "bg-rust text-paper",
  dark: "bg-ink text-paper",
  clear: "bg-transparent text-paper", // for dark backgrounds, with a light line
};

const SIZES = {
  normal: "px-inner text-button",
  small: "px-2 text-small", // for buttons inside place cards
  back: "px-inner text-small", // for the "← Back" button at the top of a page
};

type Look = {
  colour?: keyof typeof COLOURS;
  size?: keyof typeof SIZES;
  full?: boolean; // as wide as the space it sits in
};

// The look on its own, for links that should look like buttons
export function buttonStyle({
  colour = "plain",
  size = "normal",
  full = false,
}: Look = {}) {
  return `inline-flex min-h-tap cursor-pointer items-center justify-center gap-1.5 rounded-pill border-2 font-bold tracking-button whitespace-nowrap uppercase motion-safe:active:translate-0.5 ${colour === "clear" ? "border-paper" : "border-ink"} ${COLOURS[colour]} ${SIZES[size]} ${full ? "w-full" : ""}`;
}

export function Button({
  colour,
  size,
  full,
  className = "",
  ...rest
}: Look & ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`${buttonStyle({ colour, size, full })} ${className}`}
      {...rest}
    />
  );
}
