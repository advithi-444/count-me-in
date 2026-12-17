import { BackButton } from "@/components/BackButton";
import { SectionHeading } from "@/components/SectionHeading";
import { headings } from "@/content/text";
import { pageInfo } from "@/lib/pageInfo";
import { SuggestForm } from "./SuggestForm";

export const metadata = pageInfo(headings.suggest.title);

export default function SuggestPage() {
  return (
    <>
      <BackButton fallback="/places" />
      <SectionHeading main title={headings.suggest.title} />
      <SuggestForm />
    </>
  );
}
