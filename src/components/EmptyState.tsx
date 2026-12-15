import type { ReactNode } from "react";

// A dashed box for when there is nothing to show. Put buttons inside it.
export function EmptyState({
  message,
  children,
}: {
  message: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-2 border-dashed border-ink p-stack">
      <p>{message}</p>
      {children && (
        <div className="mt-2.5 flex flex-wrap items-center gap-row">
          {children}
        </div>
      )}
    </div>
  );
}
