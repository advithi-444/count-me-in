import type { ComponentProps } from "react";

// A box to type in, with its name above it
export function TextField({
  label,
  ...rest
}: { label: string } & ComponentProps<"input">) {
  return (
    <label className="mb-3 block font-bold">
      {label}
      <input
        type="text"
        autoComplete="off"
        className="mt-1 block min-h-input w-full appearance-none border-2 border-ink bg-paper px-2.5 py-2 text-button leading-normal font-normal"
        {...rest}
      />
    </label>
  );
}
