import type { Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { fonts } from "@/lib/fonts";
import { pageInfo } from "@/lib/pageInfo";
import "./globals.css";

export const metadata = pageInfo();

// Lets the app reach the edges of phones with a notch
export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fonts}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
