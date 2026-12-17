import { tabs } from "@/content/text";
import { getBusRoutes, getEmergencyContacts } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { BusView } from "./BusView";

export const metadata = pageInfo(tabs.bus);

// The emergency card here is the short one. All the numbers go on The Local (6.6).
const SHOWN_HERE = ["112", "108"];

export default async function BusPage() {
  const [routes, contacts] = await Promise.all([
    getBusRoutes(),
    getEmergencyContacts(),
  ]);

  return (
    <BusView
      routes={routes}
      helplines={contacts.filter(({ number }) => SHOWN_HERE.includes(number))}
    />
  );
}
