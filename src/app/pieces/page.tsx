import type { Metadata } from "next";
import { getEvents, getPlaces } from "@/data";
import { MemoryDemo } from "./MemoryDemo";
import { PiecesDemo } from "./PiecesDemo";

// TEMPORARY: shows every reusable piece. Delete this folder before handover (task 7.6).
export const metadata: Metadata = {
  title: "Pieces",
  robots: { index: false },
};

export default async function PiecesPage() {
  return (
    <>
      <PiecesDemo />
      <MemoryDemo places={await getPlaces()} events={await getEvents()} />
    </>
  );
}
