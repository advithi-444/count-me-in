import { moods, type Mood } from "@/content/text";

const KEYS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

// The typewriter. Tap a line on its paper to choose a mood, and again to undo it.
export function MoodPicker({
  chosen,
  onChoose,
}: {
  chosen?: Mood;
  onChoose: (mood?: Mood) => void;
}) {
  return (
    <div className="mx-auto mb-1.5 max-w-typewriter">
      <div className="mx-8.5 zoomed:mx-2 border-2 border-b-0 border-ink bg-cream px-3.5 pt-3.5 pb-4.5 shadow-typed-paper">
        {(Object.keys(moods) as Mood[]).map((mood) => {
          const on = mood === chosen;
          return (
            <button
              key={mood}
              type="button"
              aria-pressed={on}
              onClick={() => onChoose(on ? undefined : mood)}
              className={`block min-h-tap w-full cursor-pointer px-0.5 py-1.5 text-left font-typewriter text-typed-line zoomed:text-button tracking-typed uppercase ${on ? "border-b-2 border-rust text-rust" : "border-b border-dashed border-ink/35"}`}
            >
              <span aria-hidden="true" className="mr-2.5 whitespace-pre">
                [{on ? "x" : "\u00a0"}]
              </span>
              {moods[mood]}
            </button>
          );
        })}
      </div>
      {/* The machine itself is only a drawing */}
      <div aria-hidden="true">
        <div className="typewriter-roller" />
        <div className="rounded-t-[18px] rounded-b-[12px] border-2 border-ink bg-linear-to-b from-typewriter to-typewriter-dark px-2 pt-2 pb-3 shadow-hard">
          <div className="typewriter-bars" />
          {KEYS.map((row) => (
            <div key={row} className="mb-[5px] flex justify-center gap-1">
              {[...row].map((letter) => (
                <span
                  key={letter}
                  className="grid aspect-square flex-[0_1_26px] place-items-center rounded-full bg-key font-typewriter text-mini shadow-key"
                >
                  {letter}
                </span>
              ))}
            </div>
          ))}
          <div className="mx-auto mt-2 h-2.5 w-[62%] rounded-[5px] bg-key shadow-key" />
        </div>
      </div>
    </div>
  );
}
