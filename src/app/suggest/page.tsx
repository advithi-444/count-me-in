import type { Metadata } from "next";
import { BackButton } from "@/components/BackButton";
import { SectionHeading } from "@/components/SectionHeading";
import { app, headings } from "@/content/text";

export const metadata: Metadata = {
  title: `${headings.suggest.title} | ${app.name}`,
};

// Temporary page, so the button has somewhere to go. The form is task 6.7.
export default function SuggestPage() {
  return (
    <>
      <BackButton fallback="/places" />
      <SectionHeading main title={headings.suggest.title} />
    </>
  );
}
