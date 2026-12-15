import type { Metadata, Viewport } from "next";
import {
  Anton,
  Barlow_Condensed,
  Caveat,
  Special_Elite,
} from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { app } from "@/content/text";
import "./globals.css";

// Big poster-style headings
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

// Normal text and buttons
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  weight: ["500", "700"],
  subsets: ["latin"],
});

// Handwritten notes
const caveat = Caveat({
  variable: "--font-caveat",
  weight: "700",
  subsets: ["latin"],
});

// Typewriter text
const specialElite = Special_Elite({
  variable: "--font-special-elite",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: app.name,
  description: app.description,
};

// Lets the app reach the edges of phones with a notch
export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${caveat.variable} ${specialElite.variable}`}
    >
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
