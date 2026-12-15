import type { ReactNode } from "react";

// A light paper box with a hard shadow. Use className for extra spacing.
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-card p-inner shadow-hard ${className}`}>{children}</div>
  );
}
