import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyle } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { SectionHeading } from "@/components/SectionHeading";
import { app, headings, messages, tabs } from "@/content/text";

export const metadata: Metadata = {
  title: `${headings.notFound.title} | ${app.name}`,
};

// Shown for a wrong or old link. Not in the design: our teammate still has to approve it.
export default function NotFound() {
  return (
    <>
      <SectionHeading main title={headings.notFound.title} />
      <EmptyState message={messages.notFound}>
        <Link href="/" className={buttonStyle({ colour: "gold", raised: true })}>
          {tabs.home}
        </Link>
      </EmptyState>
    </>
  );
}
