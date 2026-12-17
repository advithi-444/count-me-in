"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { buttons } from "@/content/text";

// A pop-up that slides up from the bottom.
// It closes with the Close button, the Esc key, or a tap outside it.
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The browser's own pop-up keeps the keyboard inside and puts it back afterwards
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // Only a tap on the dimmed area lands on the dialog itself
        if (event.target === dialog.current) onClose();
      }}
      className="mx-auto mt-auto mb-0 max-h-[70dvh] w-full max-w-phone overflow-y-auto overscroll-contain bg-card text-ink backdrop:bg-ink/50 motion-safe:animate-sheet-up"
    >
      <div className="p-inner pb-[calc(var(--spacing-inner)+env(safe-area-inset-bottom,0px))]">
        <h2 id={titleId} className="font-poster text-heading uppercase">
          {title}
        </h2>
        {children}
        <Button raised className="mt-stack" onClick={onClose}>
          {buttons.close}
        </Button>
      </div>
    </dialog>
  );
}
