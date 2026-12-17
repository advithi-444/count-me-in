import Link from "@/components/Link";
import type { Area } from "@/data";

// An area's name in the facts. It is taller than it looks, so it is easy to tap.
export function AreaLink({ area }: { area: Pick<Area, "id" | "name"> }) {
  return (
    <Link
      href={`/areas/${area.id}`}
      className="relative -my-2.5 inline-flex min-h-tap min-w-tap items-center underline underline-offset-3"
    >
      {area.name}
    </Link>
  );
}
