"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { buttons } from "@/content/text";

// Goes back to the last screen, or to Places if this was the first one opened
export function BackButton() {
  const router = useRouter();

  return (
    <Button
      size="back"
      className="mb-stack"
      onClick={() =>
        window.history.length > 1 ? router.back() : router.push("/places")
      }
    >
      ← {buttons.back}
    </Button>
  );
}
