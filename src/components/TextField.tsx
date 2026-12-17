import type { ComponentProps } from "react";

const LABEL = "mb-3 block font-bold";
const BOX =
  "mt-1 w-full appearance-none border-2 border-ink bg-paper px-2.5 py-2 text-button leading-[normal] font-normal";

// A box to type in, with its name above it
export function TextField({
  label,
  ...rest
}: { label: string } & ComponentProps<"input">) {
  return (
    <label className={LABEL}>
      {label}
      <input
        type="text"
        autoComplete="off"
        className={`block min-h-input ${BOX}`}
        {...rest}
      />
    </label>
  );
}

// The same, with room for a few lines
export function TextArea({
  label,
  ...rest
}: { label: string } & ComponentProps<"textarea">) {
  return (
    <label className={LABEL}>
      {label}
      <textarea className={`resize-y ${BOX}`} {...rest} />
    </label>
  );
}
