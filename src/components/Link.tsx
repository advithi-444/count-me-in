"use client";

import NextLink, { useLinkStatus } from "next/link";
import { useEffect, type ComponentProps } from "react";
import { showLoading } from "@/components/Toast";

// How long a page may take before we say it is loading, in milliseconds
const SLOW = 400;

// Use this for every link inside the app. On a slow connection it shows a short
// message, so a tap never looks as if it did nothing.
export default function Link({
  children,
  ...rest
}: ComponentProps<typeof NextLink>) {
  return (
    <NextLink {...rest}>
      {children}
      <SlowMessage />
    </NextLink>
  );
}

function SlowMessage() {
  const { pending } = useLinkStatus();

  useEffect(() => {
    if (!pending) return;
    let hide: (() => void) | undefined;
    const timer = setTimeout(() => {
      hide = showLoading();
    }, SLOW);
    return () => {
      clearTimeout(timer);
      hide?.();
    };
  }, [pending]);

  return null;
}
