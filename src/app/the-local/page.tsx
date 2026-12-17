import { headings } from "@/content/text";
import { getEmergencyContacts, getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { EmergencyContacts } from "./EmergencyContacts";
import { SavedView } from "./SavedView";

export const metadata = pageInfo(headings.saved.title);

export default async function TheLocalPage() {
  const [places, helplines] = await Promise.all([
    getPlaces(),
    getEmergencyContacts(),
  ]);

  // Only what the screen needs is sent to the phone
  return (
    <SavedView
      places={places.map(({ id, city, name }) => ({ id, city, name }))}
    >
      <EmergencyContacts helplines={helplines} />
    </SavedView>
  );
}
