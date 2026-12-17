"use client";

import { ErrorScreen } from "@/components/ErrorScreen";
import { app } from "@/content/text";
import { fonts } from "@/lib/fonts";
import "./globals.css";

// If the frame itself breaks (the top bar or the tabs), this replaces the whole app
export default function AppError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className={fonts}>
      <body>
        <title>{app.name}</title>
        <main className="mx-auto min-h-dvh max-w-phone bg-shell px-page pt-page-top laptop:shadow-frame">
          <ErrorScreen onRetry={retry} />
        </main>
      </body>
    </html>
  );
}
