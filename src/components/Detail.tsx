import type { ReactNode } from "react";

// One line of facts, such as "Area  Kadri". Put these inside a <DetailList>.
export function Detail({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <>
      <dt className="font-bold">{name}</dt>
      <dd>{children}</dd>
    </>
  );
}

export function DetailList({ children }: { children: ReactNode }) {
  return (
    <dl className="mt-stack grid grid-cols-[auto_1fr] gap-x-stack gap-y-1.5">
      {children}
    </dl>
  );
}
