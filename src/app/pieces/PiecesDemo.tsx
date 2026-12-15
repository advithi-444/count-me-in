"use client";

import { useState, type ReactNode } from "react";
import { Button, buttonStyle } from "@/components/Button";
import { Card } from "@/components/Card";
import { Chip, ChipRow } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { HeartButton } from "@/components/HeartButton";
import { Sheet } from "@/components/Sheet";
import { showToast } from "@/components/Toast";
import { buttons, messages } from "@/content/text";

// TEMPORARY, so its sample words stay here instead of in text.ts.
const FILTERS = [
  "Open late",
  "Under ₹200",
  "Veg friendly",
  "Good for groups",
  "Near campus",
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-section">
      <h2 className="mb-stack font-poster text-heading uppercase">{title}</h2>
      {children}
    </section>
  );
}

export function PiecesDemo() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [stops, setStops] = useState(0);

  function addStop() {
    setStops((n) => n + 1);
    showToast(messages.added, {
      label: buttons.undo,
      onClick: () => {
        setStops((n) => n - 1);
        showToast(messages.removed);
      },
    });
  }

  return (
    <>
      <h1 className="font-poster text-title uppercase">Pieces</h1>
      <p>A temporary page for trying each piece.</p>

      <Section title="Card">
        <Card>Words and buttons go inside a card.</Card>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-row">
          <Button>Plain</Button>
          <Button colour="gold">Gold</Button>
          <Button colour="teal">Teal</Button>
          <Button colour="rust">Rust</Button>
          <Button colour="dark">Dark</Button>
          <a href="#top" className={buttonStyle()}>
            A link
          </a>
          <Button colour="gold" full>
            Full width
          </Button>
        </div>
      </Section>

      <Section title="Chips">
        <ChipRow label="Sample filters">
          {FILTERS.map((name) => (
            <Chip
              key={name}
              chosen={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </Chip>
          ))}
        </ChipRow>
      </Section>

      <Section title="Pop-up">
        <Button onClick={() => setOpen(true)}>Open the pop-up</Button>
        <Sheet
          open={open}
          onClose={() => setOpen(false)}
          title="Hello from below"
        >
          <p>Close me with the button, the Esc key, or a tap outside.</p>
        </Sheet>
      </Section>

      <Section title="Short messages">
        <div className="flex flex-wrap items-center gap-row">
          <Button onClick={() => showToast(messages.dayFull)}>
            Message only
          </Button>
          <Button colour="gold" onClick={addStop}>
            With Undo
          </Button>
          <span data-testid="stops">Stops: {stops}</span>
        </div>
      </Section>

      <Section title="Heart button">
        <HeartButton
          name="Sample place"
          saved={saved}
          onToggle={() => setSaved(!saved)}
        />
      </Section>

      <Section title="Nothing here">
        <EmptyState message={messages.noMatches}>
          <Button colour="gold">{buttons.clearFilters}</Button>
          <Button>{buttons.suggestOne}</Button>
        </EmptyState>
      </Section>
    </>
  );
}
