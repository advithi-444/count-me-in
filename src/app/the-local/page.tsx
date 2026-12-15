import type { Metadata } from "next";
import { app, headings } from "@/content/text";

export const metadata: Metadata = {
  title: `${headings.saved.title} | ${app.name}`,
};

// Temporary page, so the button has somewhere to go. The real screen comes later.
export default function TheLocalPage() {
  return (
    <h1 className="font-poster text-title uppercase">
      {headings.saved.title}
    </h1>
  );
}
