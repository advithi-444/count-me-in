import { headings } from "@/content/text";
import { pageInfo } from "@/lib/pageInfo";

export const metadata = pageInfo(headings.passport.title);

// Temporary page, so the button has somewhere to go. The real screen comes later.
export default function PassportPage() {
  return (
    <h1 className="font-poster text-title uppercase">
      {headings.passport.title}
    </h1>
  );
}
