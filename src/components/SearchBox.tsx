"use client";

// A search box that searches as you type
export function SearchBox({
  label,
  placeholder,
  value,
  onChange,
  disabled,
}: {
  label: string; // read aloud by screen readers, not shown
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <form
      role="search"
      // The results are already there, so Enter only closes the phone's keyboard
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.querySelector("input")?.blur();
      }}
    >
      <input
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-input w-full appearance-none border-2 border-ink bg-paper px-2.5 py-2 text-button placeholder:text-ink/75"
      />
    </form>
  );
}
