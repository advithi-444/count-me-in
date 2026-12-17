"use client";

import { useId, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { Popup } from "@/components/Popup";
import { buttons } from "@/content/text";

// A plain pop-up with a title and a Close button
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
  const titleId = useId();

  return (
    <Popup
      open={open}
      onClose={onClose}
      titleId={titleId}
      className="max-h-[70dvh] overflow-y-auto"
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
    </Popup>
  );
}
