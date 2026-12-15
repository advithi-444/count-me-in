import { Button } from "@/components/Button";
import { buttons } from "@/content/text";

// The Save button on a place card
export function HeartButton({
  name,
  saved,
  onToggle,
}: {
  name: string; // the place's name, so screen readers say what is being saved
  saved: boolean;
  onToggle: () => void;
}) {
  const word = saved ? buttons.saved : buttons.save;

  return (
    <Button size="small" onClick={onToggle} aria-label={`${word}: ${name}`}>
      {word}
      {/* The hidden character after the heart stops phones showing it as an emoji */}
      <span aria-hidden="true">{saved ? "♥︎" : "♡︎"}</span>
    </Button>
  );
}
