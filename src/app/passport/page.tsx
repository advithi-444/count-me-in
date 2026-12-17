import { headings } from "@/content/text";
import { getPlaces } from "@/data";
import { pageInfo } from "@/lib/pageInfo";
import { PassportView } from "./PassportView";

export const metadata = pageInfo(headings.passport.title);

export default async function PassportPage() {
  const places = await getPlaces();

  return (
    <>
      {/* For screen readers: the design shows no heading here */}
      <h1 className="sr-only">{headings.passport.title}</h1>
      {/* Only what the stamps need is sent to the phone */}
      <PassportView
        places={places.map(({ id, name, city }) => ({ id, name, city }))}
      />
    </>
  );
}
