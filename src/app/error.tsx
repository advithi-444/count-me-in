"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

// If one page breaks, the top bar and the tabs stay, and the page shows this
export default function PageError({ retry }: { retry: () => void }) {
  return <ErrorScreen onRetry={retry} />;
}
