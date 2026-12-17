"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { buttons } from "@/content/text";

// Goes back to the last screen, or to the fallback if this was the first one opened
export function BackButton({ fallback }: { fallback: string }) {
  const router = useRouter();

  return (
    <Button
      size="back"
      className="mb-stack"
      onClick={() =>
        window.history.length > 1 ? router.back() : router.push(fallback)
      }
    >
      ← {buttons.back}
    </Button>
  );
}
