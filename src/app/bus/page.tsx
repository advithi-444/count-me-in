import { tabs } from "@/content/text";
import { pageInfo } from "@/lib/pageInfo";

export const metadata = pageInfo(tabs.bus);

// Temporary page, so the tab has somewhere to go. The real screen comes later.
export default function BusPage() {
  return <h1 className="font-poster text-title uppercase">{tabs.bus}</h1>;
}
