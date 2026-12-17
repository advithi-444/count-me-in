import {
  Anton,
  Barlow_Condensed,
  Caveat,
  Special_Elite,
} from "next/font/google";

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

// Put these on <html>, so the font tokens in globals.css work
export const fonts = `${anton.variable} ${barlowCondensed.variable} ${caveat.variable} ${specialElite.variable}`;
