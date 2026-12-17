"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The empty shell of a pop-up that slides up from the bottom.
// It closes with the Esc key or a tap outside it. Give it a Close button too.
export function Popup({
  open,
  onClose,
  titleId,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string; // the id of its heading, for screen readers
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser's own pop-up keeps the keyboard inside and puts it back afterwards.
  // It must also close when someone leaves the page, or nothing else could be tapped.
  useEffect(() => {
    if (!open) return;
    const popup = dialog.current;
    popup?.showModal();
    return () => popup?.close();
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
      className={`mx-auto mt-auto mb-0 w-full max-w-phone overscroll-contain bg-card text-ink backdrop:bg-ink/50 motion-safe:animate-sheet-up ${className}`}
    >
      {children}
    </dialog>
  );
}
