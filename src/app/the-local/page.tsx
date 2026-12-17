import { headings } from "@/content/text";
import { getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { SavedView } from "./SavedView";

export const metadata = pageInfo(headings.saved.title);

export default async function TheLocalPage() {
  const places = await getPlaces();

  // Only what the screen needs is sent to the phone
  return (
    <SavedView places={places.map(({ id, city, name }) => ({ id, city, name }))} />
  );
}
