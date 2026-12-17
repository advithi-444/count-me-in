import { messages } from "@/content/text";

// Shown while a page's details are on their way. It waits a moment first,
// so it does not flash on a fast connection.
export function Loading() {
  return (
    <p className="animate-show-late font-hand text-note">{messages.loading}</p>
  );
}
