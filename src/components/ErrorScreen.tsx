"use client";

import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { SectionHeading } from "@/components/SectionHeading";
import { buttons, headings, messages } from "@/content/text";

// Shown when a page breaks. Not in the design: our teammate still has to approve it.
export function ErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert">
      <SectionHeading main title={headings.error.title} />
      <EmptyState message={messages.error}>
        <Button colour="gold" raised onClick={onRetry}>
          {buttons.tryAgain}
        </Button>
      </EmptyState>
    </div>
  );
}
