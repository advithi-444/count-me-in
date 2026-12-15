import type { Metadata } from "next";
import { PiecesDemo } from "./PiecesDemo";

// TEMPORARY: shows every reusable piece. Delete this folder before handover (task 7.6).
export const metadata: Metadata = {
  title: "Pieces",
  robots: { index: false },
};

export default function PiecesPage() {
  return <PiecesDemo />;
}
