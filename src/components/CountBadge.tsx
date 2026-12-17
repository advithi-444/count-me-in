// A small red number in the corner of a button. The button must be "relative".
export function CountBadge({
  count,
  meaning,
  className,
}: {
  count: number;
  meaning: string; // read aloud after the number
  className: string; // where it sits
}) {
  if (count === 0) return null;

  return (
    <span
      className={`absolute h-5 min-w-5 rounded-full bg-rust text-center text-mini leading-5 text-paper ${className}`}
    >
      {count}
      <span className="sr-only"> {meaning}</span>
    </span>
  );
}
