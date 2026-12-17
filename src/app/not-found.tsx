import Link from "@/components/Link";
import { buttonStyle } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { SectionHeading } from "@/components/SectionHeading";
import { headings, messages, tabs } from "@/content/text";
import { pageInfo } from "@/lib/pageInfo";

export const metadata = pageInfo(headings.notFound.title);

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
